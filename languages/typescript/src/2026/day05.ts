import type { REPLEval } from "node:repl"
import { type AocSolveFunction, getDayAndYear, runPart } from "#src/lib/advent-of-code.ts"
import { sum } from "#src/lib/iterator.ts"

const { day, year } = getDayAndYear(import.meta.filename)

console.log(`Solving ${year}/${day}...\n`)

type ButtonKind = "append" | "mult" | "div" | "replace" | "oct" | "bksp"

type Append = {
  kind: "append"
  value: number
}

type Mult = {
  kind: "mult"
  value: number
}

type Div = {
  kind: "div"
  value: number
}

type Replace = {
  kind: "replace"
  from: string
  to: string
}

type Oct = {
  kind: "oct"
}

type Bksp = {
  kind: "bksp"
}

type Button = Append | Mult | Div | Replace | Oct | Bksp

type ButtonState = {
  button: Button
  value: number
  press: number
}

const parseButton = (str: string): Button => {
  if (str === "[oct]") {
    return { kind: "oct" }
  }
  if (str === "[bksp]") {
    return { kind: "bksp" }
  }
  if (str.length === 3) {
    return { kind: "append", value: Number(str[1]) }
  }
  if (str.length === 6) {
    return { kind: "replace", from: str[1], to: str[4] }
  }
  if (str[1] === "*") {
    return { kind: "mult", value: Number(str[2]) }
  }
  if (str[1] === "/") {
    return { kind: "div", value: Number(str[2]) }
  }

  throw new Error(`Could not parse button: '${str}' - ${str.length}`)
}

const parseInput = (input: string): Button[] => {
  const raw = input.split(" ")
  return raw.map(parseButton)
}

const pressButton = (button: Button, value: number): number => {
  switch (button.kind) {
    case "append":
      return value === 0 ? button.value : Number(`${value}${button.value}`)
    case "bksp":
      return Number(String(value).slice(0, -1))
    case "div":
      return Math.floor(value / button.value)
    case "mult":
      return value * button.value
    case "oct":
      return Number(value.toString(8))
    case "replace":
      return Number(String(value).replaceAll(button.from, button.to))
  }
}

const part1: AocSolveFunction = (input: string) => {
  const buttons = parseInput(input)
  const nextButtons: ButtonState[] = buttons.map((button) => {
    return { button, value: 0, press: 1 }
  })

  const results = new Set<number>()

  while (nextButtons.length > 0) {
    const { button, value, press } = nextButtons.pop()!
    const nextVal = pressButton(button, value)
    if (press === 3) {
      results.add(nextVal)
    } else {
      nextButtons.push(
        ...buttons.map((button) => {
          return { button, value: nextVal, press: press + 1 }
        }),
      )
    }
  }

  return sum(results)
}

const part2: AocSolveFunction = (input: string) => {
  const buttons = parseInput(input)
  const nextButtons: ButtonState[] = buttons.map((button) => {
    return { button, value: 0, press: 1 }
  })

  const results = new Set<number>()

  while (nextButtons.length > 0) {
    const { button, value, press } = nextButtons.pop()!
    const nextVal = pressButton(button, value)
    if (nextVal < 10_000 && !results.has(nextVal)) {
      results.add(nextVal)
      nextButtons.push(
        ...buttons.map((button) => {
          return { button, value: nextVal, press: press + 1 }
        }),
      )
    }
  }

  return sum(results)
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
  output: "print",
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
