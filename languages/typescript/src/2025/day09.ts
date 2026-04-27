import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { parseAllInts } from "#src/lib/parse.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

// const rows = 9
// const cols = 14
// const drawPoints = (points: PolygonPoints, xPoints: Point[] = []) => {
//   const data = new Array(cols * rows).fill(".")
//
//   for (let pIndex = 0; pIndex < points.length; pIndex += 2) {
//     const arrayIndex = cols * points[pIndex + 1] + points[pIndex]
//     data[arrayIndex] = "#"
//   }
//
//   for (const p of xPoints) {
//     const [x, y] = resolvePoint(points, p)
//     const arrayIndex = y * cols + x
//     data[arrayIndex] = "X"
//   }
//
//   for (let i = 0; i < data.length; i++) {
//     if (i % cols === 0) {
//       process.stdout.write("\n")
//     }
//     process.stdout.write(data[i])
//   }
//
//   process.stdout.write("\n\n")
// }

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

const rectCrossesPolygon = (
  points: number[],
  rx1: number,
  ry1: number,
  rx2: number,
  ry2: number,
): boolean => {
  const numPoints = Math.floor(points.length / 2)

  const xMin = Math.min(rx1, rx2),
    xMax = Math.max(rx1, rx2)
  const yMin = Math.min(ry1, ry2),
    yMax = Math.max(ry1, ry2)

  for (let pos1 = 0; pos1 < numPoints; pos1++) {
    const index1 = pos1 * 2
    const pos2 = (pos1 + 1) % numPoints
    const index2 = pos2 * 2

    const px1 = points[index1]
    const py1 = points[index1 + 1]
    const px2 = points[index2]
    const py2 = points[index2 + 1]

    if (px1 === px2) {
      // Vertical Polygon Edge
      if (px1 > xMin && px1 < xMax) {
        if (Math.max(py1, py2) > yMin && Math.min(py1, py2) < yMax) {
          return true
        }
      }
    } else {
      // Horizontal Polygon Edge
      if (py1 > yMin && py1 < yMax) {
        if (Math.max(px1, px2) > xMin && Math.min(px1, px2) < xMax) {
          return true
        }
      }
    }
  }
  return false
}

const part2: AocSolveFunction = (input: string) => {
  const points = parseAllInts(input)
  const numPoints = points.length / 2

  let maxArea = 0

  for (let outer = 0; outer < numPoints; outer++) {
    const outerIndex = outer * 2
    for (let inner = 0; inner < outer; inner++) {
      const innerIndex = inner * 2

      const x1 = points[outerIndex]
      const y1 = points[outerIndex + 1]
      const x2 = points[innerIndex]
      const y2 = points[innerIndex + 1]

      const area = (Math.abs(x1 - x2) + 1) * (Math.abs(y1 - y2) + 1)

      if (area > maxArea && !rectCrossesPolygon(points, x1, y1, x2, y2)) {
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

await runPart({
  year,
  input: day,
  part: 2,
  solve: part2,
  output: "test",
})
