import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import { parseIntegerRow } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

type Operation = "+" | "*"

type WorkSheetColumn = {
  operation: Operation
  numbers: number[]
}

type WorkSheet = WorkSheetColumn[]

type OpHandler = (numbers: number[]) => number

const opHandlers: Record<Operation, OpHandler> = {
  "+": (numbers) => numbers.reduce((num, acc) => num + acc, 0),
  "*": (numbers) => numbers.reduce((num, acc) => num * acc, 1),
}

const solveColumn = ({ operation, numbers }: WorkSheetColumn): number => opHandlers[operation](numbers)

const operationMatch = /[*+]/g

const parseOperationRow = (line: string): Operation[] => {
  const matches = line.matchAll(operationMatch)
  if (!matches) {
    throw new Error("Row did not contain any operations")
  }
  return [...matches].map((m) => m[0] as Operation)
}

const parseInput = (input: string): WorkSheet => {
  const lines = input.split("\n")
  const columns: WorkSheetColumn[] = []
  const operations = parseOperationRow(lines.at(-1)!)
  for (const operation of operations) {
    columns.push({ operation, numbers: [] })
  }
  lines.forEach((line, rowIndex) => {
    if (rowIndex === lines.length - 1) {
      return
    }
    const row = parseIntegerRow(line)
    row.forEach((num, colIndex) => {
      columns[colIndex].numbers.push(num)
    })
  })
  return columns
}

const part1: AocSolveFunction = (input: string) => {
  const workSheet = parseInput(input)
  const solutions = workSheet.map(solveColumn)
  return sum(solutions)
}

const parseInput2 = (input: string): WorkSheet => {
  const lines = input.split("\n")
  const columns: WorkSheetColumn[] = []
  const operations = parseOperationRow(lines.at(-1)!)
  for (const operation of operations) {
    columns.push({ operation, numbers: [] })
  }

  const transposedLines: string[][] = []

  lines.forEach((line, rowIndex) => {
    if (rowIndex === lines.length - 1) {
      return
    }
    ;[...line].forEach((char, charIndex) => {
      if (!transposedLines[charIndex]) {
        transposedLines[charIndex] = []
      }
      transposedLines[charIndex][rowIndex] = char
    })
  })

  let currentCol = 0
  for (const line of transposedLines) {
    const num = Number.parseInt(line.join(""), 10)
    if (Number.isNaN(num)) {
      currentCol++
      continue
    }
    columns[currentCol].numbers.push(num)
  }

  return columns
}

const part2: AocSolveFunction = (input: string) => {
  const workSheet = parseInput2(input)
  const solutions = workSheet.map(solveColumn)
  return sum(solutions)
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
