import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { parseAllInts } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

const part1: AocSolveFunction = (input: string) => {
  const data = parseAllInts(input)
  const counts = new Map<number, number>()
  for (const id of data) {
    const currCount = counts.get(id) ?? 0
    counts.set(id, currCount + 1)
  }

  const sorted = [...counts].sort(([, lCount], [, rCount]) => {
    return rCount - lCount
  })
  const result = sorted[0][0] * sorted[1][0] * sorted[2][0]
  return result
}

const part2: AocSolveFunction = (input: string) => {
  const data = parseAllInts(input)
  const counts = new Map<number, number>()
  for (const id of data) {
    const currCount = counts.get(id) ?? 0
    counts.set(id, currCount + 1)
  }

  const sorted = [...counts].sort(([, lCount], [, rCount]) => {
    return rCount - lCount
  })
  const result = sorted.at(-1)![0] * sorted.at(-2)![0] * sorted.at(-3)![0]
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
  output: "print",
})
