import { runPart } from "#src/lib/advent-of-code.ts"

const day = "day01"

console.log(`Solving for ${day}...`)

const part1 = (input: string) => {
  console.log("part 1. input:\n", input)
  return "42"
}

// const part2 = (input: string) => {
//   console.log("part 2. input:\n", input)
//   return "44"
// }

await runPart({
  input: `${day}-sample`,
  part: 1,
  solve: part1,
  print: true,
  copy: false,
  output: "test",
})

// await runPart({
//   input: `${day}`,
//   part: 1,
//   solve: part1,
//   print: true,
//   output: "test",
//   copy: true,
//   output: "write",
// })

// await runPart({
//   input: `${day}-sample`,
//   part: 2,
//   solve: part2,
//   print: true,
//   copy: false,
//   // output: "test",
// })

// await runPart({
//   input: `${day}`,
//   part: 2,
//   solve: part2,
//   print: true,
//   copy: true,
//   output: "write",
// })
