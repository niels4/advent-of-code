import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import { type IntegerMatrix, printMatrix, toRefInteger } from "#src/lib/linear-algebra/solverInteger.ts"
import { parseAllInts } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

type LightIndex = number
type Button = LightIndex[]

type Machine = {
  lights: boolean[]
  buttons: Button[]
  joltages: number[]
}

type MachineState = {
  lights: boolean[]
  presses: number
  buttonIndex: number
}

const parseMachine = (line: string): Machine => {
  let lineIndex = 1
  const lights = []
  while (line[lineIndex] !== "]") {
    lights[lineIndex - 1] = line[lineIndex] === "#"
    lineIndex++
  }
  const joltageStartIndex = line.indexOf("{")
  const buttonSection = line.slice(lineIndex + 2, joltageStartIndex - 1)
  const buttons = buttonSection.split(" ").map(parseAllInts)
  const joltages = parseAllInts(line.substring(joltageStartIndex))

  return {
    lights,
    buttons,
    joltages,
  }
}

const lightsMatch = (lights1: boolean[], lights2: boolean[]): boolean => {
  return lights1.every((val, i) => val === lights2[i])
}

const parseInput = (input: string): Machine[] => input.split("\n").map(parseMachine)

const findMinPresses = (machine: Machine): number => {
  const buttons = machine.buttons

  const machineStates: MachineState[] = [
    {
      lights: new Array(machine.lights.length).fill(false),
      buttonIndex: 0,
      presses: 0,
    },
  ]

  let minPresses = Infinity

  while (machineStates.length > 0) {
    const { lights, buttonIndex, presses } = machineStates.pop()!
    if (presses >= minPresses || buttonIndex >= buttons.length) {
      continue
    }

    const lightsIfPressed = [...lights]
    const button = buttons[buttonIndex]
    button.forEach((lightIndex) => {
      lightsIfPressed[lightIndex] = !lightsIfPressed[lightIndex]
    })

    if (lightsMatch(lightsIfPressed, machine.lights)) {
      minPresses = presses + 1
      continue
    }

    machineStates.push({
      lights,
      presses,
      buttonIndex: buttonIndex + 1,
    })

    machineStates.push({
      lights: lightsIfPressed,
      presses: presses + 1,
      buttonIndex: buttonIndex + 1,
    })
  }

  return minPresses
}

const part1: AocSolveFunction = (input: string) => {
  const machines = parseInput(input)
  return sum(machines.map(findMinPresses))
}

const maxFree = 0

const findMinPressesPart2 = ({ buttons, joltages }: Machine): number => {
  const numRows = joltages.length
  const numCols = buttons.length + 1
  const data = new Array<bigint>(numRows * numCols).fill(0n)
  joltages.forEach((targetVal, row) => {
    data[row * numCols + numCols - 1] = BigInt(targetVal)
    buttons.forEach((button, col) => {
      if (button.includes(row)) {
        data[row * numCols + col] = 1n
      }
    })
  })

  const matrix: IntegerMatrix = {
    data,
    cols: numCols,
    augCols: 1,
  }

  printMatrix(matrix)
  // printMatrix(matrix, n)
  const vars = toRefInteger(matrix)
  console.log("pivots", vars)

  return 1
}

const part2: AocSolveFunction = (input: string) => {
  const machines = parseInput(input)
  const result = sum(machines.map(findMinPressesPart2))
  console.log("max free", maxFree)
  return result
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

// await runPart({
//   year,
//   input: day,
//   part: 2,
//   solve: part2,
//   output: "test",
// })
