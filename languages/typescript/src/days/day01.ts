import { runPart } from "#src/lib/advent-of-code.ts"
import { modulo } from "#src/lib/math-util.ts"
import { type Integer, parseInteger } from "#src/lib/parse.ts"

const day = "day01"

console.log(`Solving for ${day}...`)

const DIAL_SIZE = 100
const STARTING_POSITION = 50

type Direction = -1 | 1
type DialTurn = Integer

const parseDirection = (str: string): Direction => {
  switch (str) {
    case "L":
      return -1
    case "R":
      return 1
    default:
      throw new Error(`ParseError: Invalid direction: ${str}`)
  }
}

const parseDialTurn = (str: string): DialTurn => {
  const direction = parseDirection(str[0])
  const magnitude = parseInteger(str.substring(1))
  return magnitude * direction
}

const parseInput = (input: string): DialTurn[] => {
  return input.split("\n").map(parseDialTurn)
}

const doTurnsPart1 = (turns: DialTurn[]): Integer => {
  let currentPos = STARTING_POSITION
  let zeros = 0

  turns.forEach((turn) => {
    currentPos = modulo(currentPos + turn, DIAL_SIZE)

    if (currentPos === 0) {
      zeros++
    }
  })

  return zeros
}

const part1 = (input: string) => {
  const turns = parseInput(input)
  return doTurnsPart1(turns)
}

const doTurnsPart2 = (turns: DialTurn[]): Integer => {
  let currentPos = STARTING_POSITION
  let zeros = 0
  turns.forEach((turn) => {
    const prevPos = currentPos
    currentPos = modulo(currentPos + turn, DIAL_SIZE)

    if (prevPos + turn <= 0) {
      // we turned left and either landed on 0 or rolled over 0

      if (prevPos !== 0) {
        // if we weren't already on 0, then we must have seen 0 at least once more
        zeros++
      }

      // figure out how many full dial turns remain after reaching 0
      zeros += Math.floor((-turn - prevPos) / DIAL_SIZE)
    } else if (prevPos + turn >= DIAL_SIZE) {
      // we turned right and either landed on 0 or rolled over 0
      zeros++

      // figure out how many full dial turns remain after reaching 0
      zeros += Math.floor((turn - (DIAL_SIZE - prevPos)) / DIAL_SIZE)
    } // else we either didn't land on 0 or didn't rollover 0
  })

  return zeros
}

const part2 = (input: string) => {
  const turns = parseInput(input)
  return doTurnsPart2(turns)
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
