export const formatCount = (
  count: number,
  singular: string,
  plural: string,
  zero?: string,
) => {
  if (count === 0 && zero) return zero
  return `${count} ${count === 1 ? singular : plural}`
}
