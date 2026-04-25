import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { initDisjointSet, isPartitionRoot, mergePartitions } from "#src/lib/data-structures/disjointSet.ts"
import * as Heap from "#src/lib/data-structures/heap.ts"
import * as KdTree from "#src/lib/data-structures/kdTree-static.ts"
import { itemAtPosition } from "#src/lib/data-structures/strided-array.ts"
import * as SHeap from "#src/lib/data-structures/strided-heap.ts"
import { parseAllInts } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

const NUM_TOP_CIRCUITS = 3
const dims = 3 // 3 dimensional points

const distancesStride = 3
const distancesStrideIndex = 0

const parseInput = (input: string): number[] => {
  const allInts = parseAllInts(input)
  return allInts
}

const part1 =
  (numConnections: number): AocSolveFunction =>
  (input: string) => {
    const points = parseInput(input)
    const numPoints = Math.floor(points.length / dims)
    KdTree.treeify(points, dims)
    const distances: number[] = []
    const dj = initDisjointSet(numPoints)

    for (let i = 0; i < numPoints; i++) {
      const query = itemAtPosition(points, dims, i)
      const nearest = KdTree.findNearest(points, dims, query, (d) => d > 0)
      distances.push(nearest.distSq, i, nearest.index)
    }

    SHeap.heapify(distances, distancesStride, distancesStrideIndex)

    const directConnections = new Map<number, Set<number>>()

    let connectionsMade = 0
    while (connectionsMade < numConnections) {
      const [closestDist, fromIndex, toIndex] = SHeap.pop(distances, distancesStride, distancesStrideIndex)!
      const fromPoint = itemAtPosition(points, dims, fromIndex)
      const nextClosest = KdTree.findNearest(points, dims, fromPoint, (d) => d > closestDist)
      SHeap.push(distances, distancesStride, distancesStrideIndex, [
        nextClosest.distSq,
        fromIndex,
        nextClosest.index,
      ])

      if (directConnections.get(toIndex)?.has(fromIndex)) {
        continue
      }

      mergePartitions(dj, fromIndex, toIndex)
      connectionsMade++

      let fromConnections = directConnections.get(fromIndex)
      if (!fromConnections) {
        fromConnections = new Set<number>()
        directConnections.set(fromIndex, fromConnections)
      }
      fromConnections.add(toIndex)
    }

    const partitionSizes: number[] = []

    for (let i = 0; i < numPoints; i++) {
      if (isPartitionRoot(dj, i)) {
        partitionSizes.push(dj[i * 2 + 1])
      }
    }

    Heap.heapify(partitionSizes, true)

    let result = 1
    for (let i = 0; i < NUM_TOP_CIRCUITS; i++) {
      const nextVal = Heap.pop(partitionSizes, true)!
      result *= nextVal
    }

    return result
  }

const part2: AocSolveFunction = (input: string) => {
  const points = parseInput(input)
  const numPoints = Math.floor(points.length / dims)
  KdTree.treeify(points, dims)
  const distances: number[] = []
  const dj = initDisjointSet(numPoints)

  for (let i = 0; i < numPoints; i++) {
    const query = itemAtPosition(points, dims, i)
    const nearest = KdTree.findNearest(points, dims, query, (d) => d > 0)
    distances.push(nearest.distSq, i, nearest.index)
  }

  SHeap.heapify(distances, distancesStride, distancesStrideIndex)

  const directConnections = new Map<number, Set<number>>()

  let remainingCircuits = numPoints
  let lastConnectionFrom = -1
  let lastConnectionTo = -1
  while (remainingCircuits > 1) {
    const [closestDist, fromIndex, toIndex] = SHeap.pop(distances, distancesStride, distancesStrideIndex)!
    const fromPoint = itemAtPosition(points, dims, fromIndex)
    const nextClosest = KdTree.findNearest(points, dims, fromPoint, (d) => d > closestDist)
    SHeap.push(distances, distancesStride, distancesStrideIndex, [
      nextClosest.distSq,
      fromIndex,
      nextClosest.index,
    ])

    if (directConnections.get(toIndex)?.has(fromIndex)) {
      continue
    }

    if (mergePartitions(dj, fromIndex, toIndex)) {
      remainingCircuits--
      lastConnectionFrom = fromIndex
      lastConnectionTo = toIndex
    }

    let fromConnections = directConnections.get(fromIndex)
    if (!fromConnections) {
      fromConnections = new Set<number>()
      directConnections.set(fromIndex, fromConnections)
    }
    fromConnections.add(toIndex)
  }

  const fromPoint = itemAtPosition(points, dims, lastConnectionFrom)
  const toPoint = itemAtPosition(points, dims, lastConnectionTo)

  return fromPoint[0] * toPoint[0]
}

await runPart({
  year,
  input: `${day}-sample`,
  part: 1,
  solve: part1(10),
  output: "test",
})

await runPart({
  year,
  input: day,
  part: 1,
  solve: part1(1000),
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
