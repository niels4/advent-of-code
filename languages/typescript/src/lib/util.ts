import { spawn } from "node:child_process"

/**
 * Copy currently only works with mac OS
 */
const COPY_BIN = process.env.AOC_COPY_BIN ?? "pbcopy"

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
