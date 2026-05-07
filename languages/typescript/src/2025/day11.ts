import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

type DeviceId = string
type Devices = Map<DeviceId, DeviceId[]>

const parseInput = (input: string): Devices => {
  const devices: Devices = new Map()
  input.split("\n").forEach((line) => {
    const colonIndex = line.indexOf(":")
    const deviceId = line.substring(0, colonIndex)
    const outs = line.substring(colonIndex + 2).split(" ")
    devices.set(deviceId, outs)
  })
  return devices
}

const part1: AocSolveFunction = (input: string) => {
  const devices = parseInput(input)
  const deviceIds = ["you"]
  let paths = 0
  while (deviceIds.length > 0) {
    const deviceId = deviceIds.pop()
    const outs = devices.get(deviceId!)!
    for (const out of outs) {
      if (out === "out") {
        paths++
      } else {
        deviceIds.push(out)
      }
    }
  }

  return paths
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
  output: "copy",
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
