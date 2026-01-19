import { getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import { type Integer, parseInteger } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving for ${year}/${day}...\n`)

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
  let prevBatteryIndex = -1

  for (let currentBatteryIndex = 0; currentBatteryIndex < NUM_BATTERIES; currentBatteryIndex++) {
    let currentMaxJoltage = 0
    const maxSearchIndex = bank.length - (NUM_BATTERIES - 1 - currentBatteryIndex)

    for (let searchIndex = prevBatteryIndex + 1; searchIndex < maxSearchIndex; searchIndex++) {
      const joltage = bank[searchIndex]
      if (joltage > currentMaxJoltage) {
        currentMaxJoltage = joltage
        prevBatteryIndex = searchIndex
      }
      if (currentMaxJoltage === MAX_JOLTAGE) {
        break
      }
    }

    batteries.push(currentMaxJoltage)
  }

  return Number(batteries.map(String).join(""))
}

const part2 = (input: string) => {
  const banks = parseInput(input)
  const largestJoltages = banks.map(findLargestJoltagePart2)
  return sum(largestJoltages)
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
