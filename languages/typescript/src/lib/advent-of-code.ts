import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { inspect as nodeInspect } from "node:util"
import { copyString } from "./util.ts"

const YEAR = process.env.AOC_YEAR ?? "2025"

declare global {
  var inspect: (obj: unknown) => void
}

global.inspect = (obj: unknown) => {
  console.log(nodeInspect(obj, { depth: null, colors: true }))
}

export type AocPart = 1 | 2
export type OutputOption = "print" | "copy" | "write" | "test"
export type AocSolveFunction = (input: string) => string | number

const DATA_DIR = path.join("..", "..", "data", YEAR)
const INPUT_DIR = path.join(DATA_DIR, "input")
const OUTPUT_DIR = path.join(DATA_DIR, "output")

const createInputPath = (input: string) => path.join(INPUT_DIR, `${input}.input`)

const createOutputPath = (input: string, part: AocPart) => path.join(OUTPUT_DIR, `${input}_${part}.output`)

const red = "\u{001B}[31m"
const green = "\u{001B}[32m"
const bold = "\u{001B}[1m"
const reset = "\u{001B}[0m"
const checkmark = "✓"
const cross = "✗"

const readInput = async (inputFile: string): Promise<string> => {
  const inputData = await readFile(createInputPath(inputFile))
  return inputData.toString().trim()
}

const writeOutput = async (inputFile: string, part: AocPart, result: string) => {
  const outputFile = createOutputPath(inputFile, part)
  try {
    await writeFile(outputFile, result)
  } catch (e) {
    console.log("Error writing to file:", e)
  }
}

export const readExpectedOutput = async (inputFile: string, part: AocPart) => {
  const outputFile = createOutputPath(inputFile, part)
  let expected: string
  try {
    expected = (await readFile(outputFile)).toString().trim()
  } catch (e) {
    throw new Error(`Could not read output file at ${outputFile}: ${e}`)
  }

  return expected
}

export type RunPartArgs = {
  input: string
  part: AocPart
  solve: AocSolveFunction
  output?: OutputOption
}

export const runPart = async ({ input: inputFile, part, solve, output = "print" }: RunPartArgs) => {
  const input = await readInput(inputFile)
  const result = String(solve(input)).trim()

  const runTitle = `output for input '${inputFile}' part ${part}:`

  switch (output) {
    case "print":
      console.log(`Printing ${runTitle}`)
      console.log(result)
      break
    case "copy":
      console.log(`Copying ${runTitle}`)
      console.log(result)
      await copyString(result)
      break
    case "write":
      console.log(`Writing to file ${runTitle}`)
      console.log(result)
      await writeOutput(inputFile, part, result)
      break
    case "test": {
      const expected = await readExpectedOutput(inputFile, part)

      if (result === expected) {
        console.log(`${green}${bold}${checkmark} Expected result matches ${runTitle}${reset}`)
        console.log(result)
      } else {
        console.error(`${red}${bold}${cross} Expected result does NOT match ${runTitle}${reset}`)
        console.log("Expected:")
        console.log(expected)
        console.log("Got:")
        console.log(result)
      }
      break
    }
  }
  console.log()
}
