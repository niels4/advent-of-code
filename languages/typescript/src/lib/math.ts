export const isDivisibleBy = (num: number, divisor: number): boolean => num % divisor === 0

export const isEven = (num: number) => isDivisibleBy(num, 2)

export const isOdd = (num: number) => !isEven(num)

export const modulo = (num: number, divisor: number): number => {
  const result = num % divisor
  return result < 0 ? divisor + result : result
}
