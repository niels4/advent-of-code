import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving for ${year}/${day}...\n`)

const parseInput = (input: string): string[] => {
  return input.split("\n")
}

const firstDigitMatch = /^[^\d]*(\d)/
const lastDigitMatch = /(\d)[^\d]*$/

const part1: AocSolveFunction = (input) => {
  const lines = parseInput(input)
  const numbers = lines.map((line) => {
    const match1 = firstDigitMatch.exec(line)
    const match2 = lastDigitMatch.exec(line)
    if (!match1 || !match2) {
      return 0
    }
    const d1 = match1[1]
    const d2 = match2[1]
    return Number(d1 + d2)
  })
  return sum(numbers)
}
const wordMap: Record<string, string> = {
  one: "1",
  two: "2",
  three: "3",
  four: "4",
  five: "5",
  six: "6",
  seven: "7",
  eight: "8",
  nine: "9",
}

const digitCapture = `(\\d|${Object.keys(wordMap).join("|")})`
const firstDigitMatch2 = new RegExp(digitCapture)
const lastDigitMatch2 = new RegExp(`.*${digitCapture}`)

const part2: AocSolveFunction = (input) => {
  const lines = parseInput(input)
  const numbers = lines.map((line) => {
    const match1 = firstDigitMatch2.exec(line)
    const match2 = lastDigitMatch2.exec(line)

    if (!match1 || !match2) {
      return 0
    }
    const wordOrDigit1 = match1[1]
    const digit1 = wordMap[wordOrDigit1] ?? wordOrDigit1

    const wordOrDigit2 = match2[1]
    const digit2 = wordMap[wordOrDigit2] ?? wordOrDigit2
    return Number(digit1 + digit2)
  })
  return sum(numbers)
}

await runPart({
  year,
  input: `${day}-sample1`,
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
  input: `${day}-sample2`,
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
