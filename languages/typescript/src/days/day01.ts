import { testOutput } from "#src/lib/advent-of-code.ts"
import { type Integer, parseInteger } from "#src/lib/parsing.ts"

const day = "day01"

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
    const newPos = (currentPos + turn) % DIAL_SIZE
    currentPos = newPos >= 0 ? newPos : DIAL_SIZE + newPos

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

testOutput(`${day}-sample`, 1, part1)
testOutput(`${day}`, 1, part1)
