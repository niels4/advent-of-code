export const isEven = (num: number): boolean => num % 2 === 0
export const isOdd = (num: number): boolean => !isEven(num)

export const sumList = (nums: number[]): number => nums.reduce((num, acc) => num + acc, 0)
