
export function filterBySearchTerm<T>(items: T[], searchTerm: string): T[] {
  if (!searchTerm.trim()) return items;
  const lowerSearchTerm = searchTerm.toLowerCase();

  return items.filter(item =>
    Object.values(item as Record<string, unknown>).some(value => {
      if (typeof value === 'string' || typeof value === 'number') {
        return value.toString().toLowerCase().includes(lowerSearchTerm);
      }
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        return Object.values(value as Record<string, unknown>).some(subValue =>
          (typeof subValue === 'string' || typeof subValue === 'number') &&
          subValue.toString().toLowerCase().includes(lowerSearchTerm)
        );
      }
      return false;
    })
  );
}

