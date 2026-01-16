const integerMatch = /^\d+$/

export type Integer = number

export const parseInteger = (str: string): Integer => {
  if (!integerMatch.test(str)) {
    throw new Error(`ParseError: string is not an integer: "${str}"`)
  }
  return Number(str)
}
