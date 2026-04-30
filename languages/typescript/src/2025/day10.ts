import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import { parseAllInts } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

type LightIndex = number
type Button = LightIndex[]

type Machine = {
  lights: boolean[]
  buttons: Button[]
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

  return {
    lights,
    buttons,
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

// const part2: AocSolveFunction = (input: string) => {
//   console.log("input:")
//   console.log(input)
//   return 44
// }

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

// await runPart({
//   year,
//   input: `${day}-sample`,
//   part: 2,
//   solve: part2,
//   output: "test",
// })

// await runPart({
//   year,
//   input: day,
//   part: 2,
//   solve: part2,
//   output: "copy",
// })
