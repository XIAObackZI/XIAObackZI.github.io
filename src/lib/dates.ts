type SortableContentEntry = {
  data: {
    publishedAt?: Date;
    createdAt?: Date;
    year?: number;
  };
};

export function formatDate(date: Date, locale: 'en' | 'zh' = 'en'): string {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en', {
    year: 'numeric',
    month: 'short',
    day: '2-digit'
  }).format(date);
}

export function sortNewestFirst<T extends SortableContentEntry>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const aTime =
      a.data.publishedAt?.getTime() ??
      a.data.createdAt?.getTime() ??
      Date.UTC(a.data.year ?? 0, 0, 1);
    const bTime =
      b.data.publishedAt?.getTime() ??
      b.data.createdAt?.getTime() ??
      Date.UTC(b.data.year ?? 0, 0, 1);

    return bTime - aTime;
  });
}
