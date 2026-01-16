import { runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import { isDivisibleBy, isEven } from "#src/lib/math-util.ts"
import { parseInteger, type Integer } from "#src/lib/parse.ts"

const day = "day02"

type Range = {
  start: Integer
  end: Integer
}

const parseRange = (str: string): Range => {
  const [startStr, endStr] = str.split("-")
  return {
    start: parseInteger(startStr),
    end: parseInteger(endStr),
  }
}

const parseInput = (input: string): Range[] => {
  return input.split(",").map(parseRange)
}

const findInvalidIds = (ranges: Range[]): number[] => {
  const invalidIds: number[] = []

  ranges.forEach(({ start, end }) => {
    for (let idNum = start; idNum <= end; idNum++) {
      const idStr = String(idNum)
      if (!isEven(idStr.length)) {
        continue
      }
      const midIndex = idStr.length / 2
      const first = idStr.substring(0, midIndex)
      const second = idStr.substring(midIndex)
      if (first === second) {
        invalidIds.push(idNum)
      }
    }
  })

  return invalidIds
}

const part1 = (input: string) => {
  const ranges = parseInput(input)
  const ids = findInvalidIds(ranges)
  return sum(ids)
}

const findInvalidIdsPart2 = (ranges: Range[]): number[] => {
  const invalidIds: number[] = []

  ranges.forEach(({ start, end }) => {
    for (let idNum = start; idNum <= end; idNum++) {
      const idStr = String(idNum)

      for (let seqLength = 1; seqLength <= Math.floor(idStr.length / 2); seqLength++) {
        if (!isDivisibleBy(idStr.length, seqLength)) {
          continue
        }
        const nextSeq = idStr.substring(0, seqLength)
        const nextSeqRepeated = nextSeq.repeat(idStr.length / seqLength)
        if (nextSeqRepeated === idStr) {
          invalidIds.push(idNum)
          break
        }
      }
    }
  })

  return invalidIds
}

const part2 = (input: string) => {
  const ranges = parseInput(input)
  const ids = findInvalidIdsPart2(ranges)
  return sum(ids)
}

await runPart({
  input: `${day}-sample`,
  part: 1,
  solve: part1,
  print: true,
  copy: false,
  output: "test",
})

await runPart({
  input: `${day}`,
  part: 1,
  solve: part1,
  print: true,
  copy: false,
  output: "test",
})

await runPart({
  input: `${day}-sample`,
  part: 2,
  solve: part2,
  print: true,
  copy: false,
  output: "test",
})

await runPart({
  input: `${day}`,
  part: 2,
  solve: part2,
  print: true,
  copy: false,
  output: "test",
})
