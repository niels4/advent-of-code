export const isDivisibleBy = (num: number, divisor: number): boolean => num % divisor === 0

export const isEven = (num: number) => isDivisibleBy(num, 2)

export const isOdd = (num: number) => !isEven(num)

export const sumList = (nums: number[]): number => nums.reduce((num, acc) => num + acc, 0)
