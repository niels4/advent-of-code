import { runPart } from "#src/lib/advent-of-code.ts"
import { parseInteger, type Integer } from "#src/lib/parsing.ts"

const day = "day05"

console.log(`Solving for ${day}...`)

type Id = Integer

type IdRange = {
  start: Id
  end: Id
}

type Cafeteria = {
  ranges: IdRange[]
  ids: Id[]
}

const parseRange = (line: string): IdRange => {
  const [start, end] = line.split("-").map(parseInteger)
  return { start, end }
}

const parseInput = (input: string): Cafeteria => {
  const lines = input.split("\n")
  let lineIndex = 0
  const ranges: IdRange[] = []
  const ids: Id[] = []
  while (lines[lineIndex] !== "") {
    ranges.push(parseRange(lines[lineIndex]))
    lineIndex++
  }

  for (let i = lineIndex + 1; i < lines.length; i++) {
    ids.push(parseInteger(lines[i]))
  }

  return { ranges, ids }
}

const idIsInRange = (ranges: IdRange[], id: Id): boolean => {
  for (const { start, end } of ranges) {
    if (id >= start && id <= end) {
      return true
    }
  }
  return false
}

const part1 = (input: string) => {
  const cafeteria = parseInput(input)
  let validIds = 0
  cafeteria.ids.forEach((id) => {
    if (idIsInRange(cafeteria.ranges, id)) {
      validIds++
    }
  })
  return validIds
}

// const part2 = (input: string) => {
//   console.log("part 2. input:\n", input)
//   return "44"
// }

await runPart({
  input: `${day}-sample`,
  part: 1,
  solve: part1,
  print: true,
  copy: false,
  output: "test",
})

await runPart({
  input: `${day}`,
  part: 1,
  solve: part1,
  print: true,
  copy: false,
  output: "test",
})

// await runPart({
//   input: `${day}-sample`,
//   part: 2,
//   solve: part2,
//   print: true,
//   copy: false,
//   output: "test",
// })

// await runPart({
//   input: `${day}`,
//   part: 2,
//   solve: part2,
//   print: true,
//   copy: true,
//   output: "write",
// })
