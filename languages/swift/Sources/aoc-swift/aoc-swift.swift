// declare year namespaces here
enum Year2023 {}
enum Year2025 {}

@main
struct AocSwift {

  private static let days: [String: @Sendable () -> Void] = [
    "2023/day01": Year2023.day01,
    "2023/day02": Year2023.day02,
    "2023/day03": Year2023.day03,

    "2025/day01": Year2025.day01,
    "2025/day02": Year2025.day02,
    "2025/day03": Year2025.day03,
  ]

  private static let invalidArgsMessage = """
     INVALID ARGS:
       ./swift run aoc-swift <year> <day>      # run a specific day
       ./swift aoc-swift run all               # run all days for all years

     Examples:
       swift aoc-swift run 2025 1            # run day 1 for the year 2025
       swift aoc-swift run all               # run all days for all years
    """

  private struct AocArgs {
    let all: Bool
    let year: String
    let day: String
  }

  private static func validateArgs() -> AocArgs {
    var args = CommandLine.arguments.dropFirst()  // skip executable name

    guard let firstArg = args.popFirst() else {
      fatalError(invalidArgsMessage)
    }

    if firstArg == "all" {
      return AocArgs(
        all: true,
        year: "",
        day: ""
      )
    }

    guard let secondArg = args.popFirst() else {
      fatalError(invalidArgsMessage)
    }

    return AocArgs(
      all: false,
      year: firstArg,
      day: secondArg
    )
  }

  private static func runAllDays() {
    for (_, dayFunc) in days {
      dayFunc()
    }
  }

  private static func runSingleDay(year: String, day: String) {
    let key = "\(year)/\(day)"
    guard let dayFunc = days[key] else {
      let errMsg = """
        FATAL ERROR: Day entry does not exist for key: '\(key)'
        Did you remember to add it to the days map in aoc-swift.swift?
        """
      fatalError(errMsg)
    }
    dayFunc()
  }

  static func main() {
    let aocArgs = validateArgs()

    if aocArgs.all {
      runAllDays()
    } else {
      runSingleDay(year: aocArgs.year, day: aocArgs.day)
    }
  }

}
