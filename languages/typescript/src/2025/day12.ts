import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"
import { parseAllInts } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

type Region = {
  width: number
  height: number
  presents: number[]
}

const parseRegion = (line: string): Region => {
  const [width, height, ...presents] = parseAllInts(line)
  return { width, height, presents }
}

const parseInput = (input: string): Region[] => {
  const regionsStartIndex = input.lastIndexOf("\n\n")
  const regionSection = input.substring(regionsStartIndex + 2)
  return regionSection.split("\n").map(parseRegion)
}

const PRESENT_AREA = 9

const regionFitsPresents = ({ width, height, presents }: Region): boolean => {
  const regionArea = width * height
  const totalPresents = sum(presents)
  const presentsArea = totalPresents * PRESENT_AREA
  return regionArea >= presentsArea
}

const part1: AocSolveFunction = (input: string) => {
  const regions = parseInput(input)
  return regions.filter(regionFitsPresents).length
}

await runPart({
  year,
  input: day,
  part: 1,
  solve: part1,
  output: "test",
})
