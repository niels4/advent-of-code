import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

const getInstructions = (line: string): number => {
  const chars = [...line]
  outer: for (let len = 1; len < chars.length; len++) {
    const instructions = chars.slice(0, len)
    for (let i = 0; i < chars.length; i++) {
      const instructionIndex = i % len
      if (instructions[instructionIndex] === "?") {
        instructions[instructionIndex] = chars[i]
      }
      if (chars[i] !== "?" && chars[i] !== instructions[instructionIndex]) {
        continue outer
      }
    }
    return len
  }

  return chars.length
}

const part1: AocSolveFunction = (input: string) => {
  const lines = input.split("\n")
  let result = 0
  lines.forEach((line) => {
    result += getInstructions(line)
  })
  return result
}

const part2: AocSolveFunction = (input: string) => {
  const lines = input.split("\n")
  const barcode = lines.join("")
  const result = getInstructions(barcode)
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
  input: day,
  part: 2,
  solve: part2,
  output: "test",
})
