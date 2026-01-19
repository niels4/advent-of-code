import { runPart } from "#src/lib/advent-of-code.ts"

const year = process.env.AOC_YEAR
const day = "day01"

console.log(`Solving for ${day}...\n`)

const part1 = (input: string) => {
  console.log("part 1. input:")
  console.log(input)
  console.log("year:", year)
  return "42"
}

const part2 = (input: string) => {
  console.log("part 2. input:")
  console.log(input)
  return "44"
}

await runPart({
  input: `${day}-sample1`,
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

await runPart({
  input: `${day}-sample2`,
  part: 2,
  solve: part2,
  output: "test",
})

// await runPart({
//   input: `${day}`,
//   part: 2,
//   solve: part2,
//   output: "copy",
// })
