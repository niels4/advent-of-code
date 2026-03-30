export const isDivisibleBy = (num: number, divisor: number): boolean => num % divisor === 0

export const isEven = (num: number) => isDivisibleBy(num, 2)

export const isOdd = (num: number) => !isEven(num)

export const modulo = (num: number, divisor: number): number => {
  const result = num % divisor
  return result < 0 ? divisor + result : result
}

/**
 * Returns a random integer in the range [min, max].
 */
export const randomInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min
