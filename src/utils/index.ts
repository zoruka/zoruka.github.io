export const getLevel = (): number => {
  const now = new Date();
  const beforeBirthday =
    now.getMonth() < 8 || (now.getMonth() === 8 && now.getDate() < 2);
  return now.getFullYear() - 1999 - Number(beforeBirthday);
};

export const cn = (...classes: (string | undefined)[]): string => {
  return classes.filter(Boolean).join(' ');
};

export const isSamePath = (base: string, fullPath: string): boolean => {
  if (base === '/') {
    return fullPath === '/';
  }

  return fullPath.startsWith(base);
};

export const formatDate = (date: string): string => {
  return new Date(date).toLocaleDateString(undefined, {
    year: 'numeric',
    weekday: 'long',
    month: 'long',
    day: '2-digit',
  });
};
