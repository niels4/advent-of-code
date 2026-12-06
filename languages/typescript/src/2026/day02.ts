import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

const colors = ["r", "o", "y", "g", "b", "v"] as const
type Color = (typeof colors)[number]

const colorMap = new Map<Color, number>()
colors.forEach((c, i) => {
  colorMap.set(c, i)
})

const getDistance = (fromColor: Color, toColor: Color): number => {
  const fromIndex = colorMap.get(fromColor)
  const toIndex = colorMap.get(toColor)

  if (fromIndex == null || toIndex == null) {
    throw new Error("Invalid input. " + fromColor + ", " + toColor)
  }

  if (toIndex > fromIndex) {
    return toIndex - fromIndex
  }

  return colors.length - fromIndex + toIndex
}

const part1: AocSolveFunction = (input: string) => {
  let distance = 0
  let curColor: Color = colors[0]
  const inputColors = [...input] as Color[]
  inputColors.forEach((nextColor) => {
    distance += getDistance(curColor, nextColor)
    curColor = nextColor
  })
  return distance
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

await runPart({
  year,
  input: day,
  part: 1,
  solve: part1,
  output: "test",
})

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
