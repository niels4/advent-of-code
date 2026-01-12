import { testOutput } from "#src/lib/advent-of-code.ts"
import { isEven, sumList } from "#src/lib/math.ts"
import type { Integer } from "#src/lib/parsing.ts"

const day = "day02"

type Range = {
  start: Integer
  end: Integer
}

const parseRange = (str: string): Range => {
  const [startStr, endStr] = str.split("-")
  return {
    start: parseInt(startStr),
    end: parseInt(endStr),
  }
}

const parseInput = (input: string): Range[] => {
  return input.split(",").map(parseRange)
}

const findInvalidIds = (ranges: Range[]): number[] => {
  const invalidIds: number[] = []
  ranges.forEach(({ start, end }) => {
    for (let num = start; num <= end; num++) {
      const str = String(num)
      if (!isEven(str.length)) {
        continue
      }
      const midIndex = str.length / 2
      const first = str.substring(0, midIndex)
      const second = str.substring(midIndex)
      if (first === second) {
        invalidIds.push(num)
      }
    }
  })
  return invalidIds
}

const part1 = (input: string) => {
  const ranges = parseInput(input)
  const ids = findInvalidIds(ranges)
  return sumList(ids)
}

await testOutput(`${day}-sample`, 1, part1)

await testOutput(`${day}`, 1, part1)
