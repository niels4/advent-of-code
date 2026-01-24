import { writeFile } from "node:fs/promises"
import { basename, dirname, join } from "node:path"
import { inspect as nodeInspect } from "node:util"
import { copyString, readFileAndTrim } from "./util.ts"

declare global {
  var inspect: (obj: unknown) => void
}

global.inspect = (obj: unknown) => {
  console.log(nodeInspect(obj, { depth: null, colors: true }))
}

export type AocSolveFunction = (input: string) => string | number
export type AocPart = 1 | 2
export type OutputOption = "print" | "copy" | "write" | "test"

const DATA_DIR = join("..", "..", "data")
const INPUT_DIR = "input"
const OUTPUT_DIR = "output"

const createInputPath = (year: string, input: string) => join(DATA_DIR, year, INPUT_DIR, `${input}.input`)

const createOutputPath = (year: string, input: string, part: AocPart) =>
  join(DATA_DIR, year, OUTPUT_DIR, `${input}_${part}.output`)

const readInput = async (year: string, inputFile: string): Promise<string> => {
  const inputPath = createInputPath(year, inputFile)
  return readFileAndTrim(inputPath)
}

const writeOutput = async (year: string, inputFile: string, part: AocPart, result: string) => {
  const outputPath = createOutputPath(year, inputFile, part)
  await writeFile(outputPath, result)
}

export const readExpectedOutput = async (year: string, inputFile: string, part: AocPart) => {
  const outputFile = createOutputPath(year, inputFile, part)
  return readFileAndTrim(outputFile)
}

const red = "\u{001B}[31m"
const green = "\u{001B}[32m"
const bold = "\u{001B}[1m"
const reset = "\u{001B}[0m"
const checkmark = "✓"
const cross = "✗"

export type RunPartArgs = {
  year: string
  input: string
  part: AocPart
  solve: AocSolveFunction
  output?: OutputOption
}

export const runPart = async ({ year, input: inputFile, part, solve, output = "print" }: RunPartArgs) => {
  const input = await readInput(year, inputFile)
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
      await writeOutput(year, inputFile, part, result)
      break
    case "test": {
      const expected = await readExpectedOutput(year, inputFile, part)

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

const sourceExtension = ".ts"

export const getDayAndYear = (sourceFilePath: string) => {
  const fileName = basename(sourceFilePath)
  const day = fileName.substring(0, fileName.length - sourceExtension.length)
  const year = basename(dirname(sourceFilePath))
  return { day, year }
}
