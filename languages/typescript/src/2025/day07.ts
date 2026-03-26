import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { lineIterator } from "#src/lib/iterator.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

// usually i first parse the problem into a datastructure as my first step
// this problem looks like it can be solved top to bottom in 1 pass
// so I'll just iterate over each line and solve the problem as i go

const part1: AocSolveFunction = (input: string) => {
  const lines = lineIterator(input)
  const firstLine = lines.next().value!
  const firstBeam = firstLine.indexOf("S")

  let totalSplits = 0
  let beams = new Set([firstBeam])
  for (const line of lines) {
    const nextBeams = new Set<number>()
    for (const beam of beams) {
      if (beam < 0 || beam >= line.length) {
        continue
      }
      if (line[beam] === "^") {
        totalSplits++
        nextBeams.add(beam - 1)
        nextBeams.add(beam + 1)
      } else {
        nextBeams.add(beam)
      }
    }
    beams = nextBeams
  }
  return totalSplits
}

const addBeam = (beams: Map<number, number>, col: number, count: number) => {
  const beamCount = beams.get(col) ?? 0
  beams.set(col, beamCount + count)
}

const part2: AocSolveFunction = (input: string) => {
  const lines = lineIterator(input)
  const firstLine = lines.next().value!
  const firstBeam = firstLine.indexOf("S")

  let totalTimelines = 1
  let beams = new Map([[firstBeam, 1]])
  for (const line of lines) {
    const nextBeams = new Map()
    for (const [beamCol, beamCount] of beams) {
      if (beamCol < 0 || beamCol >= line.length) {
        continue
      }
      if (line[beamCol] === "^") {
        totalTimelines += beamCount
        addBeam(nextBeams, beamCol - 1, beamCount)
        addBeam(nextBeams, beamCol + 1, beamCount)
      } else {
        addBeam(nextBeams, beamCol, beamCount)
      }
    }
    beams = nextBeams
  }
  return totalTimelines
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
  output: "test",
})
