const integerMatch = /^\d+$/

export type Integer = number

export const parseInteger = (str: string): Integer => {
  if (!integerMatch.test(str)) {
    throw new Error(`ParseError: string is not an integer: "${str}"`)
  }
  return Number(str)
}

const integerRowMatch = /\d+/g

export const parseIntegerRow = (str: string): Integer[] => {
  const row: Integer[] = []
  const matches = str.matchAll(integerRowMatch)
  for (const match of matches) {
    row.push(Number.parseInt(match[0], 10))
  }
  return row
}
