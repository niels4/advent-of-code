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

const appendToMapList = <K, V>(map: Map<K, V[]>, key: K, val: V) => {
  if (!map.has(key)) {
    map.set(key, [val])
  } else {
    map.get(key)!.push(val)
  }
}

const prependToMapList = <K, V>(map: Map<K, V[]>, key: K, val: V) => {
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
    } else if (instruction.kind === "between") {
      appendToMapList(instructions, instruction.loc1, {
        kind: "reflect",
        reflect: id,
        loc: instruction.loc2,
      })
      appendToMapList(instructions, instruction.loc2, {
        kind: "reflect",
        reflect: id,
        loc: instruction.loc1,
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

type BetweenIndex = Map<string, Id[]>

const createBetweenIndex = (instructionMap: InstructionMap): BetweenIndex => {
  const index: BetweenIndex = new Map()
  for (const [id, instructionList] of instructionMap) {
    for (const instruction of instructionList) {
      if (instruction.kind !== "between") {
        continue
      }
      const betweenLocs = [instruction.loc1, instruction.loc2]
      betweenLocs.sort()
      const betweenKey = betweenLocs.join(":")
      appendToMapList(index, betweenKey, id)
    }
  }
  return index
}

const createReflectIndex = (instructionMap: InstructionMap): BetweenIndex => {
  const index: BetweenIndex = new Map()
  for (const [id, instructionList] of instructionMap) {
    for (const instruction of instructionList) {
      if (instruction.kind !== "reflect") {
        continue
      }
      const betweenLocs = [instruction.loc, instruction.reflect]
      betweenLocs.sort()
      const betweenKey = betweenLocs.join(":")
      appendToMapList(index, betweenKey, id)
    }
  }
  return index
}

const part2: AocSolveFunction = (input: string) => {
  const instructions = parseInput(input)
  const betweens = createBetweenIndex(instructions)
  const reflects = createReflectIndex(instructions)

  for (const ids of betweens.values()) {
    if (ids.length > 2) {
      throw new Error("more betweens!")
    }
    if (ids.length !== 2) {
      continue
    }
    appendToMapList(instructions, ids[0], {
      kind: "offset",
      loc: ids[1],
      x: 0,
      y: 0,
    })
    appendToMapList(instructions, ids[1], {
      kind: "offset",
      loc: ids[0],
      x: 0,
      y: 0,
    })
  }

  for (const ids of reflects.values()) {
    if (ids.length > 2) {
      throw new Error("more reflects!")
    }
    if (ids.length !== 2) {
      continue
    }
    appendToMapList(instructions, ids[0], {
      kind: "offset",
      loc: ids[1],
      x: 0,
      y: 0,
    })

    appendToMapList(instructions, ids[1], {
      kind: "offset",
      loc: ids[0],
      x: 0,
      y: 0,
    })
  }

  const resolved = new Map<Id, Coord>()
  const addToResolved = (id: Id, coord: Coord) => {
    console.log("RESOLVED:", id, coord)
    resolved.set(id, coord)
    instructions.delete(id)
  }

  console.log(`Resolved ${resolved.size}. ${instructions.size} remaining`)

  for (const [id, instructionList] of instructions) {
    for (const instruction of instructionList) {
      if (instruction.kind === "location") {
        addToResolved(id, { x: instruction.x, y: instruction.y })
        break
      }
    }
  }

  let prevResolved = -1
  while (prevResolved !== resolved.size) {
    prevResolved = resolved.size
    for (const [id, instructionList] of instructions) {
      for (const instruction of instructionList) {
        if (instruction.kind === "offset" && resolved.has(instruction.loc)) {
          const locCoord = resolved.get(instruction.loc)!
          addToResolved(id, { x: instruction.x + locCoord.x, y: instruction.y + locCoord.y })
          break
        }
        if (
          instruction.kind === "between" &&
          resolved.has(instruction.loc1) &&
          resolved.has(instruction.loc2)
        ) {
          const loc1Coord = resolved.get(instruction.loc1)!
          const loc2Coord = resolved.get(instruction.loc2)!
          addToResolved(id, { x: (loc1Coord.x + loc2Coord.x) / 2, y: (loc1Coord.y + loc2Coord.y) / 2 })
          break
        }
        if (
          instruction.kind === "reflect" &&
          resolved.has(instruction.loc) &&
          resolved.has(instruction.reflect)
        ) {
          const locCoord = resolved.get(instruction.loc)!
          const reflectCoord = resolved.get(instruction.reflect)!
          addToResolved(id, {
            x: reflectCoord.x - (locCoord.x - reflectCoord.x),
            y: reflectCoord.y - (locCoord.y - reflectCoord.y),
          })
          break
        }
      }
    }
  }

  console.log(`Resolved ${resolved.size}. ${instructions.size} remaining`)

  const printVal = (id: Id) => {
    console.log(`${id}:`, resolved.get(id))
  }
  printVal("X")
  printVal("GG")
  printVal("DFVGMW")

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
  output: "test",
})

await runPart({
  year,
  input: day,
  part: 2,
  solve: part2,
  output: "print",
})
