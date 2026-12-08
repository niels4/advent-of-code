import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { first } from "#src/lib/iterator.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

type Id = string

type Connections = Map<Id, Set<Id>>

const parseInput = (input: string): Connections => {
  const lines = input.split("\n")
  const connections: Connections = new Map()

  lines.forEach((line) => {
    const [id, edgesStr] = line.split("-")
    const edges = edgesStr.split(",")
    if (!connections.has(id)) {
      connections.set(id, new Set())
    }
    const edgesSet = connections.get(id)!
    edges.forEach((edge) => {
      edgesSet.add(edge)
      if (!connections.has(edge)) {
        connections.set(edge, new Set())
      }
      connections.get(edge)!.add(id)
    })
  })

  return connections
}

const findCornersAndBorders = (connections: Connections) => {
  const corners = new Set<Id>()
  const borders = new Set<Id>()
  const interior = new Set<Id>()

  for (const [id, edges] of connections) {
    if (edges.size === 2) {
      corners.add(id)
    } else if (edges.size === 3) {
      borders.add(id)
    } else {
      interior.add(id)
    }
  }
  return { corners, borders, interior }
}

const part1: AocSolveFunction = (input: string) => {
  const connections = parseInput(input)
  const { corners, borders, interior } = findCornersAndBorders(connections)
  const sideLength = borders.size / 4
  const middleIndex = Math.ceil(sideLength / 2)
  let prevBorder = first(corners)!
  let curBorder = first(connections.get(prevBorder)!)!

  let curIndex = 1
  while (curIndex < middleIndex) {
    for (const edge of connections.get(curBorder)!) {
      if (edge !== prevBorder && connections.get(edge)!.size === 3) {
        prevBorder = curBorder
        curBorder = edge
        break
      }
    }
    curIndex++
  }

  let prevLeft = prevBorder
  let prevMiddle = curBorder
  let prevRight: Id | undefined
  let middle: Id | undefined
  for (const edge of connections.get(prevMiddle)!) {
    if (edge === prevLeft) {
      continue
    }
    if (connections.get(edge)!.size === 4) {
      middle = edge
    } else {
      prevRight = edge
    }
  }

  if (!prevRight || !middle) {
    throw new Error("These should always be defined here")
  }

  curIndex = 1
  while (curIndex < middleIndex) {
    let nextMiddle: Id
    for (const edge of connections.get(middle)!) {
      if (edge === prevMiddle) {
        continue
      }
      if (connections.get(prevLeft)!.has(edge)) {
        prevLeft = edge
      } else if (connections.get(prevRight)!.has(edge)) {
        prevRight = edge
      } else {
        nextMiddle = edge
      }
    }
    prevMiddle = middle
    middle = nextMiddle!
    curIndex++
  }

  return middle
}

type Coord = {
  row: number
  col: number
}

const referenceCoords = new Map<Id, Coord>([
  ["1", { row: 47, col: 30 }],
  ["2", { row: 29, col: 59 }],
  ["3", { row: 56, col: 35 }],
])

const vFlip = (coords: Map<Id, Coord>, middleIndex: number) => {
  for (const coord of coords.values()) {
    coord.row = middleIndex + (middleIndex - coord.row)
  }
}

const hFlip = (coords: Map<Id, Coord>, middleIndex: number) => {
  for (const coord of coords.values()) {
    coord.col = middleIndex + (middleIndex - coord.col)
  }
}

const scaleCoords = (coords: Map<Id, Coord>) => {
  const oneRef = referenceCoords.get("1")!
  const twoRef = referenceCoords.get("2")!
  const oneCoord = coords.get("1")!
  const twoCoord = coords.get("2")!
  const refDelta = oneRef.row - twoRef.row
  const coordDelta = oneCoord.row - twoCoord.row
  const scale = refDelta / coordDelta
  for (const coord of coords.values()) {
    coord.col *= scale
    coord.row *= scale
  }
}

const offsetCoords = (coords: Map<Id, Coord>) => {
  const oneRef = referenceCoords.get("1")!
  const oneCoord = coords.get("1")!
  const rowOffset = oneRef.row - oneCoord.row
  const colOffset = oneRef.col - oneCoord.col
  for (const coord of coords.values()) {
    coord.row += rowOffset
    coord.col += colOffset
  }
}

const verifyCoords = (coords: Map<Id, Coord>) => {
  for (const [id, refCoord] of referenceCoords) {
    const targetCoord = coords.get(id)!
    if (refCoord.row !== targetCoord.row || refCoord.col !== targetCoord.col) {
      throw new Error("Target coordinates do not line up")
    }
  }
}

const part2: AocSolveFunction = (input: string) => {
  const targetIds = new Set<Id>(["1", "2", "3", "2026"])
  const targetCoords = new Map<Id, Coord>()
  const connections = parseInput(input)
  const { corners, borders, interior } = findCornersAndBorders(connections)
  const sideLength = borders.size / 4
  const totalLength = sideLength + 2

  const origin = [...corners][0]!
  let prevColPos = origin
  let [colPos, rowPos] = connections.get(origin)!

  let row = 0
  let col = 2
  if (targetIds.has(colPos)) {
    targetCoords.set(colPos, { row, col })
  }

  let prevRow = [prevColPos, colPos]
  while (col < totalLength) {
    for (const edge of connections.get(colPos)!) {
      if (connections.get(edge)!.size !== 4 && edge !== prevColPos) {
        prevColPos = colPos
        colPos = edge
        prevRow.push(colPos)
        break
      }
    }
    col++
  }

  const idsSeen = new Set<Id>()
  prevRow.forEach((id, col) => {
    if (idsSeen.has(id)) {
      throw new Error("Dup ID")
    }
    idsSeen.add(id)
    if (targetIds.has(id)) {
      targetCoords.set(id, { row, col })
    }
  })

  colPos = rowPos
  for (const edge of connections.get(colPos)!) {
    if (edge !== prevRow[0] && !connections.get(prevRow[1])!.has(edge)) {
      rowPos = edge
      break
    }
  }

  let curRow = [colPos]
  row = 1
  col = 1
  while (row < totalLength) {
    for (const edge of connections.get(colPos)!) {
      if (edge !== prevRow[col - 1] && connections.get(prevRow[col])!.has(edge)) {
        prevColPos = colPos
        colPos = edge
        curRow.push(colPos)
        break
      }
    }

    col++
    if (col >= totalLength) {
      curRow.forEach((id, col) => {
        if (idsSeen.has(id)) {
          throw new Error(`Dup ID: ${id} - ${row},${col}`)
        }
        idsSeen.add(id)
        if (targetIds.has(id)) {
          targetCoords.set(id, { row, col })
        }
      })

      prevRow = curRow
      colPos = rowPos
      curRow = [colPos]
      for (const edge of connections.get(colPos)!) {
        if (edge !== prevRow[0] && !connections.get(prevRow[1])!.has(edge)) {
          rowPos = edge
          break
        }
      }
      row++
      col = 0
    }
  }

  if (idsSeen.size !== totalLength ** 2) {
    throw new Error("Missing ids")
  }

  const oneCoords = targetCoords.get("1")!
  const twoCoords = targetCoords.get("2")!
  const middleIndex = Math.ceil(sideLength / 2)
  if (oneCoords.row < twoCoords.row) {
    vFlip(targetCoords, middleIndex)
  }
  if (oneCoords.col > twoCoords.col) {
    hFlip(targetCoords, middleIndex)
  }

  scaleCoords(targetCoords)
  offsetCoords(targetCoords)
  verifyCoords(targetCoords)
  const resultCoord = targetCoords.get("2026")!
  return `${resultCoord.row},${resultCoord.col}`
}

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
  output: "test",
})
