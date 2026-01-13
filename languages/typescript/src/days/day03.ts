import { runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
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
  return sum(largestJoltages)
}

const NUM_BATTERIES = 12

const findLargestJoltagePart2 = (bank: BatteryBank): Joltage => {
  const batteries: Joltage[] = []
  let currentMaxJoltage = 0
  let currentMaxJoltageIndex = -1

  for (let currentBatteryIndex = 0; currentBatteryIndex < NUM_BATTERIES; currentBatteryIndex++) {
    for (
      let searchIndex = currentMaxJoltageIndex + 1;
      searchIndex < bank.length - (NUM_BATTERIES - 1 - currentBatteryIndex);
      searchIndex++
    ) {
      const currentJoltage = bank[searchIndex]
      if (currentJoltage > currentMaxJoltage) {
        currentMaxJoltage = currentJoltage
        currentMaxJoltageIndex = searchIndex
      }
      if (currentMaxJoltage === MAX_JOLTAGE) {
        break
      }
    }

    batteries.push(currentMaxJoltage)
    currentMaxJoltage = 0
  }

  return Number(batteries.map(String).join(""))
}

const part2 = (input: string) => {
  const banks = parseInput(input)
  const largestJoltages = banks.map(findLargestJoltagePart2)
  return sum(largestJoltages)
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
