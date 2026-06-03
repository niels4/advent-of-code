import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import {
  getNullspaceFromV,
  solveIntermediateY,
  toColumnEchelonForm,
  toColumnHnf,
} from "#src/lib/linear-algebra/solverInteger.ts"
import { type IntegerMatrix, printMatrix } from "#src/lib/linear-algebra/util.ts"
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

let maxFree = 0
let maxJoltage = 0

const findMinPressesPart2 = ({ buttons, joltages }: Machine): number => {
  const numRows = joltages.length
  const numCols = buttons.length
  const data = new Array<bigint>(numRows * numCols).fill(0n)
  const bdata = new Array<bigint>(numCols).fill(0n)
  joltages.forEach((targetVal, row) => {
    maxJoltage = Math.max(maxJoltage, targetVal)
    bdata[row] = BigInt(targetVal)
    buttons.forEach((button, col) => {
      if (button.includes(row)) {
        data[row * numCols + col] = 1n
      }
    })
  })

  const matrix: IntegerMatrix = {
    data,
    cols: numCols,
  }

  const b: IntegerMatrix = {
    data: bdata,
    cols: 1,
  }

  // printMatrix(matrix)
  // printMatrix(matrix, n)
  const V = toColumnEchelonForm(matrix)
  console.log("CEF")
  printMatrix(matrix)
  const freeCount = toColumnHnf(matrix, V)
  if (freeCount > maxFree) {
    maxFree = freeCount
  }
  console.log("HNF", freeCount)
  printMatrix(matrix)
  console.log("")
  console.log("V")
  printMatrix(V)

  const nullspace = getNullspaceFromV(V, freeCount)
  console.log("nullspace")
  console.log(nullspace)

  console.log("b")
  printMatrix(b)

  const particularY = solveIntermediateY(matrix, b)
  console.log("particular solution y", particularY)
  if (!particularY) {
    throw new Error("No solution!")
  }
  return 1
}

const part2: AocSolveFunction = (input: string) => {
  const machines = parseInput(input)
  const result = sum(machines.map(findMinPressesPart2))
  console.log("max free", maxFree)
  console.log("max target", maxJoltage)
  console.log("max complexity", (maxJoltage ** maxFree).toLocaleString())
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
