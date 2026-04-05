import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import * as KdTree from "#src/lib/data-structures/kdTree-static.ts"
import { itemAtIndex } from "#src/lib/data-structures/strided-array.ts"
import { parseAllInts } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

const dims = 3 // 3 dimensional points

const parseInput = (input: string): number[] => {
  const allInts = parseAllInts(input)
  return allInts
}

const part1: AocSolveFunction = (input: string) => {
  const points = parseInput(input)
  const numPoints = Math.floor(points.length / dims)
  console.log("input:1")
  console.log(points)
  KdTree.treeify(points, dims)
  console.log("input:2")
  console.log(points)
  const distances: any[] = []

  for (let queryIndex = 0; queryIndex < numPoints; queryIndex++) {
    const p1 = itemAtIndex(points, dims, queryIndex)
    const nearest = KdTree.findNearest(points, dims, p1, (d) => d > 0)
    const p2 = itemAtIndex(points, dims, nearest.index)
    const dist2 = (p1[0] - p2[0]) ** 2 + (p1[1] - p2[1]) ** 2 + (p1[2] - p2[2]) ** 2
    console.log("point", p1, "->", p2, " -- ", nearest.distSq, dist2)
    distances.push({
      dist: nearest.distSq,
      dist2,
      p1,
      p2,
      p1x: p1[0],
      p2x: p2[0],
      queryIndex,
      nearest,
    })
  }

  distances.sort((l, r) => l.dist - r.dist)
  console.log(distances)
  return 42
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

// await runPart({
//   year,
//   input: day,
//   part: 1,
//   solve: part1,
//   output: "copy",
// })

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
