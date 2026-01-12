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

export const testOutput = async (inputFile: string, part: AocPart, solveFunc: AocSolveFunction) => {
  const [inputData, outputData] = await Promise.all([
    readFile(inputFilePath(inputFile)),
    readFile(outputFilePath(inputFile, part)),
  ])

  const expected = outputData.toString().trim()
  const input = inputData.toString().trim()
  const result = String(solveFunc(input)).trim()

  if (result === expected) {
    console.log(
      `${green}${bold}${checkmark} Actual output matches expected output for data '${inputFile}' part ${part}${reset}. (${result})`,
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

export const printOutput = async (inputFile: string, solveFunc: AocSolveFunction) => {
  const inputData = await readFile(inputFilePath(inputFile))
  const input = inputData.toString().trim()
  const result = String(solveFunc(input)).trim()
  console.log(`Result for input ${inputFile}:`)
  console.log(result)
}

export const writeOutput = async (inputFile: string, part: AocPart, solveFunc: AocSolveFunction) => {
  const inputData = await readFile(inputFilePath(inputFile))
  const input = inputData.toString().trim()
  const result = String(solveFunc(input)).trim()
  await writeFile(outputFilePath(inputFile, part), result)
  console.log(`Writing result for input ${inputFile} part ${part} to file`)
}

/**
 * This function only works on Mac OS
 */
export const copyOutput = async (inputFile: string, solveFunc: AocSolveFunction) => {
  const inputData = await readFile(inputFilePath(inputFile))
  const input = inputData.toString().trim()
  const result = String(solveFunc(input)).trim()

  return new Promise((resolve, reject) => {
    const copyProcess = spawn(COPY_BIN)

    copyProcess.on("exit", (code) => {
      if (code === 0) {
        console.log(`The output for key ${inputFile} has been copied to the clipboard`)
        resolve(undefined)
      } else {
        reject(new Error(`Error copying output for ${inputFile}`))
      }
    })

    copyProcess.stdin.end(result)
  })
}
