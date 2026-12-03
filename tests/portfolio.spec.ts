import { test, expect, type Page } from '@playwright/test';

const tab = (page: Page, name: string) =>
  page
    .getByRole('navigation', { name: 'Portfolio' })
    .getByRole('link', { name, exact: true });
const scrollY = (page: Page) => page.evaluate(() => window.scrollY);
const folderIsOpen = async (page: Page) => {
  await expect
    .poll(async () =>
      page
        .getByRole('navigation', { name: 'Portfolio' })
        .evaluate((nav) =>
          Math.abs(
            nav.getBoundingClientRect().top -
              parseFloat(getComputedStyle(nav).scrollMarginTop),
          ),
        ),
    )
    .toBeLessThan(2);
};

test('root keeps the profile visible with About selected and a white folder edge', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(tab(page, 'About')).toHaveAttribute('aria-current', 'page');
  await expect(
    page.getByRole('region', { name: 'Felipe Mendes profile' }),
  ).toBeInViewport();
  await page.waitForTimeout(800); // Route entry must not automatically open the root folder.
  expect(await scrollY(page)).toBe(0);
  const edge = await page.locator('main').evaluate((main) => {
    const surface = main.parentElement!;
    return {
      top: surface.getBoundingClientRect().top,
      width: surface.getBoundingClientRect().width,
      color: getComputedStyle(surface).backgroundColor,
      height: innerHeight,
      viewport: innerWidth,
    };
  });
  expect(edge.color).toBe('rgb(255, 255, 255)');
  expect(edge.width).toBe(edge.viewport);
  expect(edge.height - edge.top).toBeGreaterThanOrEqual(8);
  expect(edge.height - edge.top).toBeLessThanOrEqual(12);
  await expect(page.getByRole('navigation', { name: 'Portfolio' })).toHaveCSS(
    'background-color',
    'rgba(0, 0, 0, 0)',
  );
  await expect(page.locator('main')).toHaveCSS('max-width', '896px');
  await expect(
    page.getByRole('link', { name: 'Blog', exact: true }),
  ).toHaveCount(0);
  expect(errors).toEqual([]);
});

for (const route of ['about', 'projects']) {
  test(`direct /${route} entry opens its folder and preserves selection after scrolling to the top`, async ({
    page,
  }) => {
    await page.addInitScript(() => {
      (window as Window & { entryScroll?: number }).entryScroll =
        window.scrollY;
    });
    await page.goto(`/${route}`);
    expect(
      await page.evaluate(
        () => (window as Window & { entryScroll?: number }).entryScroll,
      ),
    ).toBe(0);
    const selectedName = route === 'about' ? 'About' : 'Projects';
    await expect(tab(page, selectedName)).toHaveAttribute(
      'aria-current',
      'page',
    );
    await folderIsOpen(page);
    await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
    // Tabs scroll away with the folder; returning to the top must not reopen it.
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect(tab(page, selectedName)).not.toBeInViewport();
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect.poll(() => scrollY(page)).toBe(0);
    await page.waitForTimeout(800);
    expect(await scrollY(page)).toBe(0);
    await expect(
      page.getByRole('region', { name: 'Felipe Mendes profile' }),
    ).toBeInViewport();
    await expect(tab(page, selectedName)).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect(page).toHaveURL(new RegExp(`/${route}$`));
  });
}

test('tabs open folders, keep active clicks open, and support browser history', async ({
  page,
}) => {
  await page.goto('/');
  await tab(page, 'Projects').click();
  await expect(page).toHaveURL(/\/projects$/);
  await folderIsOpen(page);
  await tab(page, 'Projects').click();
  await folderIsOpen(page);
  await expect(page.locator('main')).toBeFocused();
  await tab(page, 'About').click();
  await expect(page).toHaveURL(/\/about$/);
  await folderIsOpen(page);
  await page.goBack();
  await expect(page).toHaveURL(/\/projects$/);
  await folderIsOpen(page);
  await expect(tab(page, 'Projects')).toHaveAttribute('aria-current', 'page');
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(() => scrollY(page)).toBe(0);
  await expect(tab(page, 'About')).toHaveAttribute('aria-current', 'page');
});

test('switching open folders preserves the document and scroll position on a static host', async ({
  page,
}) => {
  await page.goto('/about');
  await folderIsOpen(page);
  await page.waitForTimeout(100); // Let the initial opening animation finish.
  const position = await scrollY(page);
  const originalNav = await page
    .getByRole('navigation', { name: 'Portfolio' })
    .elementHandle();
  const requests: string[] = [];
  page.on('request', (request) => {
    if (
      request.isNavigationRequest() ||
      request.resourceType() === 'fetch'
    ) {
      requests.push(request.url());
    }
  });
  await page.evaluate(() => {
    const state = window as Window & { lowestScroll: number };
    state.lowestScroll = window.scrollY;
    window.addEventListener('scroll', () => {
      state.lowestScroll = Math.min(state.lowestScroll, window.scrollY);
    });
  });

  const checkFolder = async (name: string, heading: string) => {
    await expect(tab(page, name)).toHaveAttribute('aria-current', 'page');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      heading,
    );
    await expect(page).toHaveTitle(`${name} · Felipe Mendes`);
    await folderIsOpen(page);
    await page.waitForTimeout(600); // Detect delayed reloads or opening animations.
    expect(
      await originalNav!.evaluate(
        (nav) => nav === document.querySelector('nav'),
      ),
    ).toBe(true);
    expect(
      await page.evaluate(
        () => (window as Window & { lowestScroll: number }).lowestScroll,
      ),
    ).toBeGreaterThanOrEqual(position - 1);
    expect(requests).toEqual([]);
  };

  await tab(page, 'Projects').click();
  await expect(page).toHaveURL(/\/projects$/);
  await checkFolder('Projects', 'WalletConnect Pay');
  await tab(page, 'About').click();
  await checkFolder('About', 'Experience');
  await tab(page, 'Projects').click();
  await checkFolder('Projects', 'WalletConnect Pay');
});

test('content includes the approved roles, dates, work locations, and source links', async ({
  page,
}) => {
  await page.goto('/projects');
  await folderIsOpen(page);
  const pay = page.getByRole('article').filter({
    has: page.getByRole('heading', {
      name: 'WalletConnect Pay',
      exact: true,
    }),
  });
  await expect(pay).toContainText('Senior Software Engineer · Since 2026');
  await expect(pay).toContainText('under 80 ms.');
  await expect(
    pay.getByRole('link', { name: 'View product: WalletConnect Pay' }),
  ).toHaveAttribute('href', 'https://walletconnect.com/payments');
  const dashboard = page.getByRole('article').filter({
    has: page.getByRole('heading', { name: 'Reown Dashboard', exact: true }),
  });
  await expect(dashboard).toContainText('Senior Software Engineer · 2025');
  await expect(dashboard).not.toContainText('present');
  await expect(page.getByText('OPEN SOURCE', { exact: true })).toHaveCount(2);
  await expect(page.getByText('Personal Project · Since 2024')).toHaveCount(1);
  await tab(page, 'About').click();
  await expect(page.getByText('Remote', { exact: true })).toHaveCount(2);
  await expect(
    page.getByText('On-site · Santa Rita do Sapucaí, Brazil', { exact: true }),
  ).toHaveCount(2);
  await expect(
    page.getByRole('link', { name: 'KeyMax', exact: true }),
  ).toHaveAttribute('href', 'https://keymax.com.br');
  await expect(
    page.getByRole('link', { name: 'KeyMax', exact: true }),
  ).toHaveCSS('font-size', '24px');
  await expect(
    page.getByText("Let's build something together."),
  ).toHaveCount(1);
});

test('keyboard navigation and reduced motion work without hiding the destination', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await folderIsOpen(page);
  await page.goto('/projects');
  await folderIsOpen(page);
  const animation = await page
    .getByText('OPEN SOURCE', { exact: true })
    .first()
    .locator('span')
    .evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).toBe('none');
});

test('pages fit narrow screens without horizontal overflow', async ({
  page,
}) => {
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: width === 320 ? 568 : 844 });
    for (const path of ['/', '/about', '/projects']) {
      await page.goto(path);
      if (path !== '/') await folderIsOpen(page);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      if (path === '/') {
        const profile = await page
          .getByRole('region', { name: 'Felipe Mendes profile' })
          .boundingBox();
        const navigation = await page
          .getByRole('navigation', { name: 'Portfolio' })
          .boundingBox();
        expect(profile!.y).toBeGreaterThanOrEqual(0);
        expect(profile!.y + profile!.height).toBeLessThanOrEqual(navigation!.y);
      }
    }
  }
});

test('retired blog paths return a missing page', async ({ request }) => {
  for (const path of ['/blog', '/blog/about-this-site']) {
    expect((await request.get(path)).status()).toBe(404);
  }
});

test('a small wheel gesture opens the folder and closes it at the upper boundary', async ({
  page,
}) => {
  await page.goto('/');
  await page.mouse.wheel(0, 4);
  await folderIsOpen(page);
  const openY = await scrollY(page);
  // Continued trackpad events must not restart the opening animation.
  await page.mouse.wheel(0, 200);
  await expect.poll(() => scrollY(page)).toBeGreaterThan(openY + 100);
  await page.mouse.wheel(0, -20);
  await page.waitForTimeout(200);
  expect(await scrollY(page)).toBeGreaterThan(openY);
  await page.evaluate((y) => window.scrollTo(0, y), openY);
  await page.mouse.wheel(0, -4);
  await expect.poll(() => scrollY(page)).toBe(0);
  await tab(page, 'Projects').click();
  await folderIsOpen(page);
  await page.mouse.wheel(0, -4);
  await expect.poll(() => scrollY(page)).toBe(0);
  await expect(tab(page, 'Projects')).toHaveAttribute('aria-current', 'page');
  await page.mouse.wheel(0, 4);
  await folderIsOpen(page);
  await expect(page).toHaveURL(/\/projects$/);
});

test('arrow keys complete both transitions', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('ArrowDown');
  await folderIsOpen(page);
  await page.keyboard.press('ArrowUp');
  await expect.poll(() => scrollY(page)).toBe(0);
});

test('short touch swipes complete both transitions', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Touch interaction uses the mobile browser.');
  await page.goto('/');
  const session = await page.context().newCDPSession(page);
  const swipe = async (start: number, end: number) => {
    await session.send('Input.dispatchTouchEvent', {
      type: 'touchStart',
      touchPoints: [{ x: 190, y: start }],
    });
    const direction = Math.sign(end - start);
    for (
      let y = start + direction * 10;
      direction * (end - y) >= 0;
      y += direction * 10
    ) {
      await session.send('Input.dispatchTouchEvent', {
        type: 'touchMove',
        touchPoints: [{ x: 190, y }],
      });
      await page.waitForTimeout(20);
    }
    await session.send('Input.dispatchTouchEvent', {
      type: 'touchEnd',
      touchPoints: [],
    });
  };
  await swipe(600, 550);
  await folderIsOpen(page);
  await swipe(400, 450);
  await expect.poll(() => scrollY(page)).toBe(0);
});

test('fonts load locally without a late font stylesheet', async ({ page }) => {
  const fontRequests: string[] = [];
  page.on('request', (request) => {
    if (
      request.resourceType() === 'font' ||
      request.url().includes('fonts.googleapis.com')
    )
      fontRequests.push(request.url());
  });
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  expect(fontRequests.length).toBe(3);
  expect(
    fontRequests.every((url) => url.startsWith('http://localhost:4173/fonts/')),
  ).toBe(true);
  await expect(page.locator('link[rel="preload"][as="font"]')).toHaveCount(3);
  expect(
    await page.evaluate(() =>
      [...document.fonts].every(
        (font) => font.display === 'block' && font.status === 'loaded',
      ),
    ),
  ).toBe(true);
});
