import { type AocSolveFunction, runPart } from "#src/lib/advent-of-code.ts"

const day = "day00"

console.log(`Solving for ${day}...\n`)

const part1: AocSolveFunction = (input: string) => {
  console.log("part 1. input:")
  console.log(input)
  return "42"
}

// const part2: AocSolveFunction = (input: string) => {
//   console.log("part 2. input:")
//   console.log(input)
// }

await runPart({
  input: `${day}-sample`,
  part: 1,
  solve: part1,
  output: "test",
})

// await runPart({
//   input: `${day}`,
//   part: 1,
//   solve: part1,
//   output: "copy",
// })

// await runPart({
//   input: `${day}-sample`,
//   part: 2,
//   solve: part2,
//   output: "test",
// })

// await runPart({
//   input: `${day}`,
//   part: 2,
//   solve: part2,
//   output: "copy",
// })
