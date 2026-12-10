import { reverse } from "dns"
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

type Instruction = LocationInstruction | OffsetInstruction | BetweenInstruction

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

const parseInput = (input: string): Map<Id, Instruction> => {
  const lines = input.split("\n")
  const instructions = new Map<Id, Instruction>()
  lines.forEach((line) => {
    const [id, instructionStr] = line.split(" is ")
    const instruction = parseInstruction(instructionStr)
    instructions.set(id, instruction)
  })

  return instructions
}

const seen = new Set<Id>()

const resolveLocation = (instructions: Map<Id, Instruction>, loc: Id): Coord => {
  if (seen.has(loc)) {
    throw new Error(`Location resolved twice! ${loc}`)
  }
  const instruction = instructions.get(loc)
  if (!instruction) {
    throw new Error(`Instruction not found: ${loc}`)
  }

  if (instruction.kind === "location") {
    return { x: instruction.x, y: instruction.y }
  }

  if (instruction.kind === "offset") {
    const fromLoc = resolveLocation(instructions, instruction.loc)
    return {
      x: fromLoc.x + instruction.x,
      y: fromLoc.y + instruction.y,
    }
  }

  const loc1 = resolveLocation(instructions, instruction.loc1)
  const loc2 = resolveLocation(instructions, instruction.loc2)
  return {
    x: (loc1.x + loc2.x) / 2,
    y: (loc1.y + loc2.y) / 2,
  }
}

const part1: AocSolveFunction = (input: string) => {
  const instructions = parseInput(input)
  seen.clear()
  const result = resolveLocation(instructions, "SHOVEL")
  return `${result.x},${result.y}`
}

type BetweenIndex = Map<string, number>

type OffsetIndex = Map<Id, OffsetInstruction[]>

const createBetweenIndex = (instructions: Map<Id, Instruction>): BetweenIndex => {
  const index: BetweenIndex = new Map()
  for (const [id, instruction] of instructions) {
    if (instruction.kind !== "between") {
      continue
    }
    const ids = [id, instruction.loc1, instruction.loc2]
    ids.forEach((key) => {
      if (!index.has(key)) {
        index.set(key, 1)
      } else {
        index.set(key, index.get(key)! + 1)
      }
    })
  }
  return index
}

const createOffsetIndex = (instructions: Map<Id, Instruction>): OffsetIndex => {
  const index: OffsetIndex = new Map()
  for (const [id, instruction] of instructions) {
    if (instruction.kind !== "offset") {
      continue
    }
    if (!index.has(id)) {
      index.set(id, [instruction])
    } else {
      index.get(id)!.push(instruction)
    }

    const reverse: OffsetInstruction = {
      kind: "offset",
      loc: id,
      x: instruction.x * -1,
      y: instruction.y * -1,
    }
    if (!index.has(instruction.loc)) {
      index.set(instruction.loc, [reverse])
    } else {
      index.get(instruction.loc)!.push(reverse)
    }
  }
  return index
}

type ReverseIndex = Map<
  Id,
  {
    instruction: Instruction
    id: Id
  }[]
>

const addToMapList = (map: Map<any, any[]>, key: any, val: any) => {
  if (!map.has(key)) {
    map.set(key, [val])
  } else {
    map.get(key)!.push(val)
  }
}

const createReverseIndex = (instructions: Map<Id, Instruction>): ReverseIndex => {
  const index: ReverseIndex = new Map()
  for (const [id, instruction] of instructions) {
    if (instruction.kind === "offset") {
      addToMapList(index, instruction.loc, { id, instruction })
    } else if (instruction.kind === "between") {
      addToMapList(index, instruction.loc1, { id, instruction })
      addToMapList(index, instruction.loc2, { id, instruction })
    }
  }
  return index
}

const findId = (instructions: Map<Id, Instruction>, index: ReverseIndex, id: Id) => {
  const own = instructions.get(id)
  const rev = index.get(id)
  console.log("Finding ID:", id)
  console.log("own: ", own)
  console.log("rev: ", rev)
  try {
    const loc = resolveLocation(instructions, id)
    console.log("RESOVLED!:", loc)
    throw new Error(`resolved: ${id}`)
  } catch {
    // noop
  }
}

const part2: AocSolveFunction = (input: string) => {
  const instructions = parseInput(input)
  const reverse = createReverseIndex(instructions)
  findId(instructions, reverse, "X")
  findId(instructions, reverse, "GG")
  findId(instructions, reverse, "PPSS")
  findId(instructions, reverse, "DBNWQ")
  findId(instructions, reverse, "QJCTP")
  findId(instructions, reverse, "PKK")
  findId(instructions, reverse, "SRHJ")
  findId(instructions, reverse, "PWFSQG")
  findId(instructions, reverse, "HNPKT")
  findId(instructions, reverse, "VSFW")

  return 42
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
  output: "print",
})

await runPart({
  year,
  input: day,
  part: 2,
  solve: part2,
  output: "print",
})
