import { spawn } from "node:child_process"
import { readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { inspect } from "node:util"

declare global {
  var inspect: (obj: any) => void
}

global.inspect = (obj: any) => {
  console.log(inspect(obj, { depth: null, colors: true }))
}

export type AocPart = 1 | 2
export type WriteOrTest = "write" | "test"
export type AocSolveFunction = (input: string) => string | number

const COPY_BIN = "pbcopy"
const DATA_DIR = path.join("..", "..", "data")
const INPUT_DIR = path.join(DATA_DIR, "input")
const OUTPUT_DIR = path.join(DATA_DIR, "output", "typescript")
const inputFilePath = (input: string) => path.join(INPUT_DIR, `${input}.input`)
const outputFilePath = (input: string, part: AocPart) => path.join(OUTPUT_DIR, `${input}_${part}.output`)

const red = "\u{001B}[31m"
const green = "\u{001B}[32m"
const bold = "\u{001B}[1m"
const reset = "\u{001B}[0m"
const checkmark = "✓"
const cross = "✗"

const writeOutput = async (inputFile: string, part: AocPart, result: string) => {
  const outputFile = outputFilePath(inputFile, part)
  try {
    await writeFile(outputFile, result)
  } catch (e) {
    console.log("Error writing to file:", e)
  }
  console.log(`Writing result for input ${inputFile} part ${part} to file.`)
}

export const testOutput = async (inputFile: string, part: AocPart, result: string) => {
  const outputFile = outputFilePath(inputFile, part)
  let expected: string
  try {
    expected = (await readFile(outputFile)).toString().trim()
  } catch (e) {
    console.log(`Could not read output file at ${outputFile}: ${e}`)
    return
  }

  if (result === expected) {
    console.log(
      `${green}${bold}${checkmark} Actual output matches expected output for data '${inputFile}' part ${part}${reset}.`,
    )
  } else {
    console.error(
      `${red}${bold}${cross} Actual output did not match expected output for data '${inputFile}' part ${part}${reset}`,
    )
    console.log("Expected:")
    console.log(expected)
    console.log("Got:")
    console.log(result)
  }
}

/**
 * This function only works on Mac OS
 */
export const copyString = async (str: string) => {
  return new Promise((resolve, reject) => {
    const copyProcess = spawn(COPY_BIN)

    copyProcess.on("exit", (code) => {
      if (code === 0) {
        console.log("<Result copied to clipboard>")
        resolve(undefined)
      } else {
        console.log("Error: Failed to copy result to clipboard")
        reject(new Error(`Error copying result... ${code}`))
      }
    })

    copyProcess.stdin.end(str)
  })
}

export type RunPartArgs = {
  input: string
  part: AocPart
  solve: AocSolveFunction
  print?: boolean
  copy?: boolean
  output?: WriteOrTest
}

export const runPart = async ({
  input: inputFile,
  part,
  solve,
  print = false,
  copy = false,
  output,
}: RunPartArgs) => {
  const inputData = await readFile(inputFilePath(inputFile))
  const input = inputData.toString().trim()
  const result = String(solve(input)).trim()

  const promises: Promise<unknown>[] = []

  if (print) {
    console.log(`Result for input ${inputFile} part ${part}:`)
    console.log(result)
  }

  if (copy) {
    promises.push(copyString(result))
  }

  if (output === "write") {
    promises.push(writeOutput(inputFile, part, result))
  } else if (output === "test") {
    promises.push(testOutput(inputFile, part, result))
  }

  Promise.allSettled(promises)
}
