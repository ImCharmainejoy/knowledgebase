export function wordCount(val: string | number): number {
  if (!val) return 0

  if (typeof val === 'number') {
    return Math.floor(Math.log10(Math.abs(val))) + 1
  }

  return val.trim().split(/\s+/).length
}
export function initialLetter(item: string): string {
  if (!item || typeof item !== 'string') return ''

  return item
    .trim()
    .split(/\s+/)
    .map(word => word[0])
    .join('')
    .toUpperCase()
}

export function textCapitalize(text: string): string {
  if (!text) return ''
  return text.replace(/\b\w/g, char => char.toUpperCase())
}