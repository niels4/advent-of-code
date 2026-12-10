import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

type Id = string

type Coord = { x: number; y: number }

type LocationInstruction = {
  kind: "location"
  x: number
  y: number
}

type OffsetInstruction = {
  kind: "offset"
  loc: Id
  x: number
  y: number
}

type BetweenInstruction = {
  kind: "between"
  loc1: Id
  loc2: Id
}

type ReflectInstruction = {
  kind: "reflect"
  reflect: Id
  loc: Id
}

type Instruction = LocationInstruction | OffsetInstruction | BetweenInstruction | ReflectInstruction

type InstructionMap = Map<Id, Instruction[]>

const appendToMapList = (map: Map<any, any[]>, key: any, val: any) => {
  if (!map.has(key)) {
    map.set(key, [val])
  } else {
    map.get(key)!.push(val)
  }
}

const prependToMapList = (map: Map<any, any[]>, key: any, val: any) => {
  if (!map.has(key)) {
    map.set(key, [val])
  } else {
    map.get(key)!.unshift(val)
  }
}

const parseInstruction = (str: string): Instruction => {
  if (str.startsWith("at")) {
    const coordStr = str.slice("at ".length)
    const [x, y] = coordStr.split(",").map((val) => Number(val))
    return { kind: "location", x, y }
  }

  if (str.startsWith("between")) {
    const idStr = str.slice("between ".length)
    const [loc1, loc2] = idStr.split(" and ")
    return { kind: "between", loc1, loc2 }
  }

  const [offsetStr, loc] = str.split(" from ")
  const [x, y] = offsetStr.split(",").map((val) => Number(val))
  return { kind: "offset", loc, x, y }
}

const parseInput = (input: string): InstructionMap => {
  const lines = input.split("\n")
  const instructions: InstructionMap = new Map()
  lines.forEach((line) => {
    const [id, instructionStr] = line.split(" is ")
    const instruction = parseInstruction(instructionStr)
    prependToMapList(instructions, id, instruction)

    if (instruction.kind === "offset") {
      appendToMapList(instructions, instruction.loc, {
        kind: "offset",
        loc: id,
        x: -instruction.x,
        y: -instruction.y,
      })
    }
  })

  return instructions
}

const seen = new Set<Id>()

const resolveLocation = (instructions: InstructionMap, loc: Id): Coord | undefined => {
  if (seen.has(loc)) {
    throw new Error(`Location resolved twice! ${loc}`)
  }
  const instructionList = instructions.get(loc)
  if (!instructionList) {
    throw new Error(`Location not found: ${loc}`)
  }

  for (const instruction of instructionList) {
    switch (instruction.kind) {
      case "location":
        return { x: instruction.x, y: instruction.y }
      case "offset": {
        const fromLoc = resolveLocation(instructions, instruction.loc)
        if (!fromLoc) {
          continue
        }
        return {
          x: fromLoc.x + instruction.x,
          y: fromLoc.y + instruction.y,
        }
      }

      case "between": {
        const loc1 = resolveLocation(instructions, instruction.loc1)
        const loc2 = resolveLocation(instructions, instruction.loc2)
        if (!loc1 || !loc2) {
          continue
        }
        return {
          x: (loc1.x + loc2.x) / 2,
          y: (loc1.y + loc2.y) / 2,
        }
      }

      case "reflect": {
        const reflect = resolveLocation(instructions, instruction.reflect)
        const loc = resolveLocation(instructions, instruction.loc)
        if (!reflect || !loc) {
          continue
        }
        return {
          x: reflect.x - (loc.x - reflect.x),
          y: reflect.y - (loc.y - reflect.y),
        }
      }
    }
  }
}

const part1: AocSolveFunction = (input: string) => {
  const instructions = parseInput(input)
  seen.clear()
  const result = resolveLocation(instructions, "SHOVEL")!
  return `${result.x},${result.y}`
}

// const part2: AocSolveFunction = (input: string) => {
//   const instructions = parseInput(input)
//   return 42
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
//   input: day,
//   part: 2,
//   solve: part2,
//   output: "print",
// })
