import { getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import { isDivisibleBy, isEven } from "#src/lib/math-util.ts"
import { type Integer, parseInteger } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving for ${year}/${day}...\n`)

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

type IsInvalidTest = (id: Integer) => boolean

const isInvalidIdPart1: IsInvalidTest = (id) => {
  const idStr = String(id)
  if (!isEven(idStr.length)) {
    return false
  }
  const midIndex = idStr.length / 2
  const first = idStr.substring(0, midIndex)
  const second = idStr.substring(midIndex)
  return first === second
}

const findInvalidIds = (ranges: Range[], isInvalid: IsInvalidTest): Integer[] => {
  const invalidIds: number[] = []

  ranges.forEach(({ start, end }) => {
    for (let id = start; id <= end; id++) {
      if (isInvalid(id)) {
        invalidIds.push(id)
      }
    }
  })

  return invalidIds
}

const part1 = (input: string) => {
  const ranges = parseInput(input)
  const ids = findInvalidIds(ranges, isInvalidIdPart1)
  return sum(ids)
}

const isInvalidIdPart2: IsInvalidTest = (id) => {
  const idStr = String(id)

  for (let seqLength = 1; seqLength <= Math.floor(idStr.length / 2); seqLength++) {
    if (!isDivisibleBy(idStr.length, seqLength)) {
      continue
    }
    const nextSeq = idStr.substring(0, seqLength)
    const nextSeqRepeated = nextSeq.repeat(idStr.length / seqLength)
    if (nextSeqRepeated === idStr) {
      return true
    }
  }

  return false
}

const part2 = (input: string) => {
  const ranges = parseInput(input)
  const ids = findInvalidIds(ranges, isInvalidIdPart2)
  return sum(ids)
}

await runPart({
  year,
  input: `${day}-sample`,
  part: 1,
  solve: part1,
  output: "test",
})

await runPart({
  year,
  input: day,
  part: 1,
  solve: part1,
  output: "test",
})

await runPart({
  year,
  input: `${day}-sample`,
  part: 2,
  solve: part2,
  output: "test",
})

await runPart({
  year,
  input: day,
  part: 2,
  solve: part2,
  output: "test",
})
