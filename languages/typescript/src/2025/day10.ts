import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import { toRefInteger, toRowHnf } from "#src/lib/linear-algebra/solverInteger.ts"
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

const parseInput = (input: string): Machine[] => input.split("\n").map(parseMachine)

type MachineState = {
  lights: boolean[]
  presses: number
  buttonIndex: number
}

const lightsMatch = (lights1: boolean[], lights2: boolean[]): boolean => {
  return lights1.every((val, i) => val === lights2[i])
}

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

/**
 * Solves the system by forming the augmented matrix, converting to Row HNF,
 * and using a bottom-up branch-and-bound search over the valid positive integers.
 */
const solveWithRowHnf = (matrix: IntegerMatrix, b: IntegerMatrix): bigint | undefined => {
  const numRows = b.data.length
  const numCols = matrix.cols
  const totalCols = numCols + 1

  // 1. Build the Augmented Matrix [A | b]
  const augData = new Array<bigint>(numRows * totalCols).fill(0n)
  for (let r = 0; r < numRows; r++) {
    for (let c = 0; c < numCols; c++) {
      augData[r * totalCols + c] = matrix.data[r * numCols + c]
    }
    augData[r * totalCols + numCols] = b.data[r]
  }

  const augMatrix: IntegerMatrix = {
    data: augData,
    cols: totalCols,
    augCols: 1,
  }

  // 2. Transform to Row Echelon Form, then Row HNF
  const vars = toRefInteger(augMatrix)
  toRowHnf(augMatrix, vars)

  // 3. Extract equations from bottom to top (most constrained first)
  const equations: { coeffs: bigint[]; rhs: bigint }[] = []
  for (let r = numRows - 1; r >= 0; r--) {
    const coeffs = augMatrix.data.slice(r * totalCols, r * totalCols + numCols)
    const rhs = augMatrix.data[r * totalCols + numCols]

    // Skip empty rows (0 = 0)
    if (coeffs.every((c) => c === 0n)) {
      if (rhs !== 0n) return undefined // Mathematical contradiction (0 = c)
      continue
    }
    equations.push({ coeffs, rhs })
  }

  // 4. Backtracking search to find minimum sum of presses
  const x = new Array<bigint>(numCols).fill(-1n) // -1n indicates unbound
  let minSum: bigint | undefined

  const search = (eqIndex: number, currentSum: bigint) => {
    // Pruning: abandon branch if sum already exceeds the best known minimum
    if (minSum !== undefined && currentSum >= minSum) return

    // Base case: all equations satisfied
    if (eqIndex >= equations.length) {
      if (minSum === undefined || currentSum < minSum) {
        minSum = currentSum
      }
      return
    }

    const eq = equations[eqIndex]
    const unboundVars: number[] = []
    let boundSum = 0n

    // Evaluate knowns and unknowns for the current equation
    for (let c = 0; c < numCols; c++) {
      if (eq.coeffs[c] !== 0n) {
        if (x[c] === -1n) {
          unboundVars.push(c)
        } else {
          boundSum += eq.coeffs[c] * x[c]
        }
      }
    }

    const target = eq.rhs - boundSum

    // Condition A: 0 unbound variables. Verify truth statement.
    if (unboundVars.length === 0) {
      if (target === 0n) {
        search(eqIndex + 1, currentSum)
      }
      return
    }

    // Condition B: 1 unbound variable. Solve algebraically.
    if (unboundVars.length === 1) {
      const v = unboundVars[0]
      const coeff = eq.coeffs[v]

      if (target % coeff === 0n) {
        const val = target / coeff
        if (val >= 0n) {
          // Positivity constraint
          x[v] = val
          search(eqIndex + 1, currentSum + val)
          x[v] = -1n // Backtrack
        }
      }
      return
    }

    // Condition C: Multiple unbound variables. Brute force iterate the first unknown.
    const v = unboundVars[0]
    for (let val = 0n; val <= 300n; val++) {
      x[v] = val
      // Recurse on the SAME equation index to bind the remaining unknowns in this row
      search(eqIndex, currentSum + val)
    }
    x[v] = -1n // Backtrack
  }

  search(0, 0n)
  return minSum
}

const findMinPressesPart2 = ({ buttons, joltages }: Machine): number => {
  const numRows = joltages.length
  const numCols = buttons.length

  const data = new Array<bigint>(numRows * numCols).fill(0n)
  const bdata = new Array<bigint>(numRows).fill(0n) // Fixed length to numRows

  joltages.forEach((targetVal, row) => {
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

  const minPresses = solveWithRowHnf(matrix, b)

  if (minPresses === undefined) {
    printMatrix(matrix)
    throw new Error("Could not find optimal solution")
  }

  return Number(minPresses)
}

const part2: AocSolveFunction = (input: string) => {
  const machines = parseInput(input)
  const result = sum(machines.map(findMinPressesPart2))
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
