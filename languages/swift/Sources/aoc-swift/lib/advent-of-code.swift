import Foundation

struct Aoc {

  typealias SolveFunction = (_ input: String) -> Any

  enum AocPart: String, CustomStringConvertible {
    case one = "1"
    case two = "2"

    var description: String { rawValue }
  }

  enum OutputOption: CaseIterable {
    case print
    case copy
    case write
    case test
  }

  enum Paths {
    static let dataDir = URL(fileURLWithPath: "..")
      .appendingPathComponent("..")
      .appendingPathComponent("data")

    static let inputDir = "input"
    static let outputDir = "output"

    static func createInputPath(year: String, input: String) -> URL {
      dataDir
        .appendingPathComponent(year)
        .appendingPathComponent(inputDir)
        .appendingPathComponent("\(input).input")
    }

    static func createOutputPath(
      year: String,
      input: String,
      part: AocPart
    ) -> URL {
      dataDir
        .appendingPathComponent(year)
        .appendingPathComponent(outputDir)
        .appendingPathComponent("\(input)_\(part).output")
    }
  }

  private static func readInput(year: String, input: String) -> String {
    let inputPath = Paths.createInputPath(year: year, input: input)
    return util.readFileAndTrim(withPath: inputPath)
  }

  private static func writeOutput(year: String, input: String, part: AocPart, result: String) {
    let outputPath = Paths.createOutputPath(year: year, input: input, part: part)
    util.writeFile(withPath: outputPath, content: result)
  }

  private static func readExpectedOutput(year: String, input: String, part: AocPart) -> String {
    let outputPath = Paths.createOutputPath(year: year, input: input, part: part)
    return util.readFileAndTrim(withPath: outputPath)
  }

  private static let red = "\u{001B}[31m"
  private static let green = "\u{001B}[32m"
  private static let bold = "\u{001B}[1m"
  private static let reset = "\u{001B}[0m"
  private static let checkmark = "✓"
  private static let cross = "✗"

  static func runPart(
    year: String, input: String, part: AocPart, solve: SolveFunction, output: OutputOption
  ) {
    let inputContent = readInput(year: year, input: input)
    let runTitle = "output for input '\(input)' part \(part):"

    let resultAny = solve(inputContent)

    let result = String(describing: resultAny).trimmingCharacters(in: .whitespacesAndNewlines)

    print()
    switch output {
    case .print:
      print("Printing \(runTitle)")
      print(result)
    case .copy:
      print("Copying \(runTitle)")
      print(result)
      util.copyString(result)
    case .write:
      print("Writing \(runTitle)")
      print(result)
      writeOutput(year: year, input: input, part: part, result: result)
    case .test:
      let expected = readExpectedOutput(year: year, input: input, part: part)
      if result == expected {
        print("\(green)\(bold)\(checkmark) Expected result matches \(runTitle)\(reset)")
        print(result)
      } else {
        print("\(red)\(bold)\(cross) Expected result does NOT match \(runTitle)\(reset)")
        print("Expected:")
        print(expected)
        print("Got:")
        print(result)
      }
    }
  }

  static let STRUCT_PREFIX = "Year"

  static func getDayAndYear(funcName: String, structName: String) -> (String, String) {
    let funcParts = funcName.split(separator: "(")
    let day = String(funcParts.first!)
    let startIndex = structName.index(structName.startIndex, offsetBy: STRUCT_PREFIX.count)
    let year = String(structName[startIndex...])
    return (day, year)
  }

}
