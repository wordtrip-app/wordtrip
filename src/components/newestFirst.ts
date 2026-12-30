/** Newest first, the order the months and their items show in. */
export const newestFirst = <T>(items: T[], dateOf: (item: T) => Date | undefined): T[] =>
  items.filter((i) => dateOf(i)).sort((a, b) => dateOf(b)!.getTime() - dateOf(a)!.getTime())
