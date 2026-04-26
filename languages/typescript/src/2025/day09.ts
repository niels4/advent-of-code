import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { parseAllInts } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

const part1: AocSolveFunction = (input: string) => {
  const points = parseAllInts(input)
  let maxArea = 0
  for (let outer = 0; outer < points.length; outer += 2) {
    for (let inner = 0; inner < outer; inner += 2) {
      const area =
        (1 + Math.abs(points[outer] - points[inner])) * (1 + Math.abs(points[outer + 1] - points[inner + 1]))
      if (area > maxArea) {
        maxArea = area
      }
    }
  }
  return maxArea
}

const part2: AocSolveFunction = (input: string) => {
  const points = parseAllInts(input)
  let maxArea = 0
  for (let outer = 0; outer < points.length; outer += 2) {
    for (let inner = 0; inner < outer; inner += 2) {
      const area =
        (1 + Math.abs(points[outer] - points[inner])) * (1 + Math.abs(points[outer + 1] - points[inner + 1]))
      if (area > maxArea) {
        maxArea = area
      }
    }
  }
  return maxArea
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

// await runPart({
//   year,
//   input: day,
//   part: 2,
//   solve: part2,
//   output: "copy",
// })
