import { runPart } from "#src/lib/advent-of-code.ts"

const day = "day04"

console.log(`Solving for ${day}...`)

const ROLL = "@"
const EMPTY = "."

type GridItem = typeof ROLL | typeof EMPTY
type GridRow = GridItem[]
type Grid = GridRow[]

const parseGridRow = (line: string): GridRow => {
  return [...line] as GridRow
}

const parseInput = (input: string): Grid => {
  return input.split("\n").map(parseGridRow)
}

const MAX_NEARBY_ROLLS = 3

const isValidLocation = (grid: Grid, row: number, col: number): boolean => {
  const numRows = grid.length
  const numCols = grid[0].length
  return row >= 0 && row < numRows && col >= 0 && col < numCols
}

const isRollAccessable = (grid: Grid, row: number, col: number): boolean => {
  let nearbyRollCount = 0
  for (let rowDelta = -1; rowDelta <= 1; rowDelta++) {
    for (let colDelta = -1; colDelta <= 1; colDelta++) {
      const nextRow = row + rowDelta
      const nextCol = col + colDelta
      if ((rowDelta === 0 && colDelta === 0) || !isValidLocation(grid, nextRow, nextCol)) {
        continue
      }
      if (grid[nextRow][nextCol] === ROLL) {
        nearbyRollCount++
        if (nearbyRollCount > MAX_NEARBY_ROLLS) {
          return false
        }
      }
    }
  }
  return true
}

const part1 = (input: string) => {
  const grid = parseInput(input)
  let accessableCount = 0

  grid.forEach((gridRow, row) => {
    gridRow.forEach((gridItem, col) => {
      if (gridItem === ROLL && isRollAccessable(grid, row, col)) {
        accessableCount++
      }
    })
  })

  return accessableCount
}

const part2 = (input: string) => {
  const grid = parseInput(input)
  let totalRemoved = 0
  let removedThisPass = -1

  while (removedThisPass !== 0) {
    removedThisPass = 0
    grid.forEach((gridRow, row) => {
      gridRow.forEach((gridItem, col) => {
        if (gridItem === ROLL && isRollAccessable(grid, row, col)) {
          grid[row][col] = EMPTY
          totalRemoved++
          removedThisPass++
        }
      })
    })
  }

  return totalRemoved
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
