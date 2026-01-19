import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import { type Integer, parseInteger } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving for ${year}/${day}...\n`)

const MAX_RED = 12
const MAX_GREEN = 13
const MAX_BLUE = 14

const redMatch = /(\d+) red/
const greenMatch = /(\d+) green/
const blueMatch = /(\d+) blue/

type Grab = {
  red: Integer
  green: Integer
  blue: Integer
}

type Game = Grab[]

const parseGrab = (grabStr: string): Grab => {
  const grab: Grab = {
    red: 0,
    green: 0,
    blue: 0,
  }

  const hasRed = redMatch.exec(grabStr)
  if (hasRed) {
    grab.red = parseInteger(hasRed[1])
  }

  const hasGreen = greenMatch.exec(grabStr)
  if (hasGreen) {
    grab.green = parseInteger(hasGreen[1])
  }

  const hasBlue = blueMatch.exec(grabStr)
  if (hasBlue) {
    grab.blue = parseInteger(hasBlue[1])
  }

  return grab
}

const parseGame = (line: string): Game => {
  // the first grabStr will also include the game ID, its ok because its ignored by the parseGrab function
  const grabStrs = line.split(";")
  return grabStrs.map(parseGrab)
}

const parseInput = (input: string): Game[] => {
  const lines = input.split("\n")
  return lines.map(parseGame)
}

const calculateScore = (game: Game, gameIndex: number) => {
  for (const grab of game) {
    const { red, blue, green } = grab
    if (red > MAX_RED || green > MAX_GREEN || blue > MAX_BLUE) {
      return 0
    }
  }
  return gameIndex + 1
}

const part1: AocSolveFunction = (input: string) => {
  const games = parseInput(input)
  const scores = games.map(calculateScore)
  return sum(scores)
}

const calculatePower = (game: Game) => {
  let maxRed = 0
  let maxBlue = 0
  let maxGreen = 0
  for (const grab of game) {
    const { red, blue, green } = grab
    maxRed = Math.max(maxRed, red)
    maxBlue = Math.max(maxBlue, blue)
    maxGreen = Math.max(maxGreen, green)
  }
  return maxRed * maxBlue * maxGreen
}

const part2: AocSolveFunction = (input: string) => {
  const games = parseInput(input)
  const powers = games.map(calculatePower)
  return sum(powers)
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
