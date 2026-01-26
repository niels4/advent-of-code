import Foundation

enum util {
  private static let COPY_BIN_VAR = "AOC_COPY_BIN"
  private static let DEFAULT_COPY_BIN = "pbcopy"

  static func readFile(withPath url: URL) -> String {
    let content: String

    do {
      content = try String(contentsOf: url, encoding: .utf8)
    } catch {
      fatalError("Failed to read file at \(url.path): \(error)")
    }

    return content
  }

  static func readFileAndTrim(withPath url: URL) -> String {
    return readFile(withPath: url).trimmingCharacters(in: .whitespacesAndNewlines)
  }

  static func writeFile(withPath url: URL, content: String) {
    do {
      try content.write(to: url, atomically: true, encoding: .utf8)
    } catch {
      fatalError("Failed to write file: \(error)")
    }
  }

  static func copyString(_ str: String) {
    let copyBin = ProcessInfo.processInfo.environment[COPY_BIN_VAR] ?? DEFAULT_COPY_BIN

    let process = Process()
    process.executableURL = URL(fileURLWithPath: "/usr/bin/env")
    process.arguments = [copyBin]

    let inputPipe = Pipe()
    process.standardInput = inputPipe

    do {
      try process.run()

      if let data = str.data(using: .utf8) {
        inputPipe.fileHandleForWriting.write(data)
      }
      inputPipe.fileHandleForWriting.closeFile()

      process.waitUntilExit()

      if process.terminationStatus == 0 {
        print("<Result copied to clipboard>")
      } else {
        print("Error: Failed to copy result to clipboard (exit code \(process.terminationStatus))")
      }
    } catch {
      print("Error running \(copyBin): \(error)")
    }
  }
}
