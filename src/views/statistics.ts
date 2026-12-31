// Preserve bounds such as p < 0.001 when expressing probabilities as percentages.
export function chanceText(p: string) {
  const [operator, value] = p.split(' ')
  return (operator === '<' ? 'less than ' : '') + Number((Number(value) * 100).toFixed(3)) + '%'
}
