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

const doTurnsPart2 = (turns: DialTurn[]): Integer => {
  let currentPos = STARTING_POSITION
  let zeros = 0
  turns.forEach((turn) => {
    const magnitude = Math.abs(turn)
    const prevPos = currentPos
    const newPos = (currentPos + turn) % DIAL_SIZE
    currentPos = newPos >= 0 ? newPos : DIAL_SIZE + newPos

    if (turn < 0 && newPos <= 0) {
      // we rolled over 0 turning left

      if (prevPos !== 0) {
        // if we weren't already on 0, then we must have passed 0 at least once
        zeros++
      }

      // figure out how many full dial turns remain after reaching 0
      zeros += Math.floor((magnitude - prevPos) / DIAL_SIZE)
    } else if (prevPos + turn >= DIAL_SIZE) {
      // we rolled forward turning right

      // we either passed 0 at least once or landed on 0
      zeros++

      // figure out how many full dial turns remain after reaching 0
      zeros += Math.floor((magnitude - (DIAL_SIZE - prevPos)) / DIAL_SIZE)
    } else if (currentPos === 0) {
      // we didn't roll over either way, check if we landed on 0 anyhow
      zeros++
    }
  })

  return zeros
}

const part2 = (input: string) => {
  const turns = parseInput(input)
  return doTurnsPart2(turns)
}

await testOutput(`${day}-sample`, 1, part1)
await testOutput(`${day}`, 1, part1)

await testOutput(`${day}-sample`, 2, part2)
await testOutput(`${day}`, 2, part2)
