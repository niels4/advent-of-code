import { runPart } from "#src/lib/advent-of-code.ts"
import { sumList } from "#src/lib/math.ts"
import { parseInteger, type Integer } from "#src/lib/parsing.ts"

const day = "day03"

console.log(`Solving for ${day}...`)

type Joltage = Integer
type BatteryBank = Joltage[]

const MAX_JOLTAGE = 9

const parseBatteryBank = (line: string): BatteryBank => {
  return [...line].map(parseInteger)
}

const parseInput = (input: string) => input.split("\n").map(parseBatteryBank)

const findLargestJoltage = (bank: BatteryBank): Joltage => {
  let joltage1 = 0
  let joltage1Index = 0
  let joltage2 = 0

  for (let index = 0; index < bank.length - 1; index++) {
    const currentJoltage = bank[index]
    if (currentJoltage > joltage1) {
      joltage1 = currentJoltage
      joltage1Index = index
    }
    if (joltage1 === MAX_JOLTAGE) {
      break
    }
  }

  for (let index = joltage1Index + 1; index < bank.length; index++) {
    const currentJoltage = bank[index]
    if (currentJoltage > joltage2) {
      joltage2 = currentJoltage
    }
    if (joltage2 === MAX_JOLTAGE) {
      break
    }
  }

  return Number(`${joltage1}${joltage2}`)
}

const part1 = (input: string) => {
  const banks = parseInput(input)
  const largestJoltages = banks.map(findLargestJoltage)
  return sumList(largestJoltages)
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

await runPart({
  input: `${day}`,
  part: 1,
  solve: part1,
  print: true,
  copy: false,
  output: "test",
})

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
