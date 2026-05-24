import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import { solveInteger, toRefInteger } from "#src/lib/linear-algebra/solverInteger.ts"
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

const maxColSize = 4
const printMatrix = (matrix: bigint[], n: number): void => {
  matrix.forEach((val, i) => {
    if (i % n === 0) {
      console.log("")
    }
    let numSize = val === 0n ? 1 : Math.floor(Math.log10(Math.abs(Number(val)))) + 1
    if (val < 0) {
      numSize += 1
    }
    process.stdout.write(" ".repeat(maxColSize - numSize))
    process.stdout.write(String(val))
  })
  console.log("")
}

let maxFree = 0

const findMinPressesPart2 = ({ buttons, joltages }: Machine): number => {
  const m = joltages.length
  const n = buttons.length + 1
  const matrix = new Array<bigint>(m * n).fill(0n)
  joltages.forEach((targetVal, row) => {
    matrix[row * n + n - 1] = BigInt(targetVal)
    buttons.forEach((button, col) => {
      if (button.includes(row)) {
        matrix[row * n + col] = 1n
      }
    })
  })
  // printMatrix(matrix, n)
  const pivots = toRefInteger(matrix, n)
  // console.log("pivots", pivots)
  if (pivots >= buttons.length) {
    console.log("Full rank!")
    printMatrix(matrix, n)
    const result = solveInteger(matrix, n)
    console.log("result", result)
  } else {
    const freeVars = buttons.length - pivots
    maxFree = Math.max(freeVars, maxFree)
    console.log("Free vars", freeVars)
  }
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

await runPart({
  year,
  input: day,
  part: 2,
  solve: part2,
  output: "test",
})
