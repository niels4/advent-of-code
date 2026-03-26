import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { parseIntegerRow } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

type Point3d = [number, number, number]

const parseInput = (input: string) => input.split("\n").map(parseIntegerRow) as Point3d[]

const part1: AocSolveFunction = (input: string) => {
  const boxes = parseInput(input)
  console.log("input:")
  console.log(boxes)
  return 42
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

// await runPart({
//   year,
//   input: day,
//   part: 1,
//   solve: part1,
//   output: "copy",
// })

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
