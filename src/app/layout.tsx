import './globals.scss';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Felipe Mendes · Software Engineer',
  description:
    'Software Engineer building systems and products. Explore my experience, backend infrastructure work, and personal projects.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {['press-start-2p-latin', 'dm-sans-latin', 'dm-mono-latin'].map(
          (font) => (
            <link
              key={font}
              rel="preload"
              href={`/fonts/${font}.woff2`}
              as="font"
              type="font/woff2"
              crossOrigin="anonymous"
            />
          ),
        )}
      </head>
      <body>{children}</body>
    </html>
  );
}
