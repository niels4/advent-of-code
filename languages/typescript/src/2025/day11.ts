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

const countPaths = (
  devices: Devices,
  start: DeviceId,
  end: DeviceId,
  memo = new Map<string, number>(),
): number => {
  const memoResult = memo.get(start)
  if (memoResult != null) {
    return memoResult
  }

  let result = 0

  const outs = devices.get(start)!
  if (outs.includes(end)) {
    result = 1
  } else if (!outs.includes("out")) {
    for (const out of outs) {
      result += countPaths(devices, out, end, memo)
    }
  }

  memo.set(start, result)
  return result
}

const part1: AocSolveFunction = (input: string) => {
  const devices = parseInput(input)
  return countPaths(devices, "you", "out")
}

const part2: AocSolveFunction = (input: string) => {
  const devices = parseInput(input)
  const p1 = countPaths(devices, "svr", "fft")
  const p2 = countPaths(devices, "fft", "dac")
  const p3 = countPaths(devices, "dac", "out")
  return p1 * p2 * p3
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
  input: `${day}_2-sample`,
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
