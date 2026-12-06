import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

const TREE = "#"

const part1: AocSolveFunction = (input: string) => {
  const rows = input.split("\n")
  const size = rows.length
  let numSquares = 0

  rows.forEach((rowSquares, row) => {
    ;[...rowSquares].forEach((square, col) => {
      if (square !== TREE) {
        return
      }
      const maxLength = (row > col ? size - row : size - col) - 1
      if (maxLength > 0) {
      }
      for (let length = 1; length <= maxLength; length++) {
        if (
          rows[row + length][col] === TREE &&
          rows[row][col + length] === TREE &&
          rows[row + length][col + length] === TREE
        ) {
          numSquares++
        }
      }
    })
  })

  return numSquares
}

// const part2: AocSolveFunction = (input: string) => {
//   console.log("input:")
//   console.log(input)
//   return 44
// }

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

// await runPart({
//   year,
//   input: `${day}-sample`,
//   part: 2,
//   solve: part2,
//   output: "test",
// })

// await runPart({
//   year,
//   input: day,
//   part: 2,
//   solve: part2,
//   output: "copy",
// })
