// initialize year namespaces here
enum Year2025 {}

@main
struct AocSwift {

  static let INVALID_ARGS_MESSAGE = """
     INVALID ARGS:
       ./swift run aoc-swift <year> <day>      # run a specific day
       ./swift aoc-swift run all               # run all days for all years

     Examples:
       swift aoc-swift run 2025 1            # run day 1 for the year 2025
       swift aoc-swift run all               # run all days for all years
    """

  let hi = "hey"

  struct AocArgs {
    let all: Bool
    let year: String
    let day: String
  }

  static func validateArgs() -> AocArgs {
    var args = CommandLine.arguments.dropFirst()  // skip executable name

    guard let firstArg = args.popFirst() else {
      fatalError(INVALID_ARGS_MESSAGE)
    }

    if firstArg == "all" {
      return AocArgs(
        all: true,
        year: "",
        day: ""
      )
    }

    guard let secondArg = args.popFirst() else {
      fatalError(INVALID_ARGS_MESSAGE)
    }

    return AocArgs(
      all: false,
      year: firstArg,
      day: secondArg
    )
  }

  static func runAllDays() {
    print("Running all days")
  }

  static func runSingleDay(year: String, day: String) {
    print("Running single day \(year)/\(day)")
    Year2025.day01()
    Year2025.day02()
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
