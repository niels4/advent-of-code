import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import { parseInteger } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving for ${year}/${day}...\n`)

type NumberLocation = {
  start: number
  end: number
  value: number
}

type SymbolLocation = {
  index: number
  value: string
}

type Row = {
  numbers: NumberLocation[]
  symbols: SymbolLocation[]
}

const numberMatcher = /\d+/g

const symbolMatcher = /[^\d.]/g

const parseRow = (line: string): Row => {
  const symbolMatches = line.matchAll(symbolMatcher)
  const symbols: SymbolLocation[] = [...symbolMatches].map((match) => {
    const index = match.index
    const value = match[0]
    return { index, value }
  })

  const numberMatches = line.matchAll(numberMatcher)
  const numbers: NumberLocation[] = [...numberMatches].map((match) => {
    const numberStr = match[0]
    const start = match.index
    const end = start + numberStr.length - 1
    const value = parseInteger(numberStr)
    return { start, end, value }
  })

  return { numbers, symbols }
}

const parseInput = (input: string): Row[] => {
  const lines = input.split("\n")
  return lines.map(parseRow)
}

const isSymbolAdjacent = (numberStart: number, numberEnd: number, symbolLocation: number) => {
  return symbolLocation >= numberStart - 1 && symbolLocation <= numberEnd + 1
}

const isPart = (rows: Row[], rowIndex: number, numberLoc: NumberLocation): boolean => {
  const { start, end } = numberLoc
  // check the above, current, and below rows for adjacent symbols
  for (let rowDiff = -1; rowDiff <= 1; rowDiff++) {
    const nextRowIndex = rowIndex + rowDiff
    if (nextRowIndex < 0 || nextRowIndex >= rows.length) {
      continue
    }
    const nextRow = rows[nextRowIndex]
    for (const symbolLoc of nextRow.symbols) {
      if (isSymbolAdjacent(start, end, symbolLoc.index)) {
        return true
      }
    }
  }
  return false
}

const findParts = (rows: Row[]): number[] => {
  const parts: number[] = []
  rows.forEach((row, rowIndex) => {
    row.numbers.forEach((numberLoc) => {
      if (isPart(rows, rowIndex, numberLoc)) {
        parts.push(numberLoc.value)
      }
    })
  })
  return parts
}

const part1: AocSolveFunction = (input: string) => {
  const rows = parseInput(input)
  const parts = findParts(rows)
  return sum(parts)
}

const GEAR_SYMBOL = "*"

type Gear = {
  part1: number
  part2: number
}

const findGearParts = (rows: Row[], rowIndex: number, gearIndex: number) => {
  const parts: number[] = []
  for (let rowDiff = -1; rowDiff <= 1; rowDiff++) {
    const nextRowIndex = rowIndex + rowDiff
    if (nextRowIndex < 0 || nextRowIndex >= rows.length) {
      continue
    }
    const nextRow = rows[nextRowIndex]
    for (const { start, end, value } of nextRow.numbers) {
      if (isSymbolAdjacent(start, end, gearIndex)) {
        parts.push(value)
      }
    }
  }
  return parts
}

const findGears = (rows: Row[]): Gear[] => {
  const gears: Gear[] = []
  rows.forEach((row, rowIndex) => {
    row.symbols.forEach((symbolLoc) => {
      if (symbolLoc.value !== GEAR_SYMBOL) {
        return
      }
      const parts = findGearParts(rows, rowIndex, symbolLoc.index)
      if (parts.length === 2) {
        gears.push({
          part1: parts[0],
          part2: parts[1],
        })
      }
    })
  })
  return gears
}

const part2: AocSolveFunction = (input: string) => {
  const rows = parseInput(input)
  const gears = findGears(rows)
  const gearRatios = gears.map(({ part1, part2 }) => part1 * part2)
  return sum(gearRatios)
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
