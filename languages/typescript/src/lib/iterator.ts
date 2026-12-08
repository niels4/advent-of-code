export const sum = (iterable: Iterable<number>): number => {
  let total = 0
  for (const value of iterable) {
    total += value
  }
  return total
}

export const sumInt = (iterable: Iterable<bigint>): bigint => {
  let total = 0n
  for (const value of iterable) {
    total += value
  }
  return total
}

export const first = <T>(iterable: Iterable<T>): T | undefined => {
  for (const value of iterable) {
    return value
  }
}

export function* lineIterator(str: string) {
  let currentPos = 0
  while (true) {
    const nextNewline = str.indexOf("\n", currentPos)

    if (nextNewline === -1) {
      if (currentPos < str.length) yield str.slice(currentPos)
      break
    }

    yield str.slice(currentPos, nextNewline)
    currentPos = nextNewline + 1
  }
}
