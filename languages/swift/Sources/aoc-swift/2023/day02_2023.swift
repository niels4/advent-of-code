extension Year2023 {

  private enum Color: String {
    case red
    case green
    case blue
  }

  private struct Grab {
    var red: Int = 0
    var green: Int = 0
    var blue: Int = 0
  }

  private typealias Game = [Grab]

  private static func parseGrab(_ grabStr: Substring) -> Grab {
    let pattern = /(\d+) (red|green|blue)/
    let matches = grabStr.matches(of: pattern)
    var grab = Grab()
    for match in matches {
      let count = Int(match.output.1)!
      let color = Color(rawValue: String(match.output.2))!
      switch color {
      case .red:
        grab.red = count
      case .green:
        grab.green = count
      case .blue:
        grab.blue = count
      }
    }

    // parse each color value from the grab string representation
    return grab
  }

  private static func parseGame(_ line: Substring) -> Game {
    let split = line.split(separator: ";")
    return split.map(parseGrab)
  }

  private static func parseInput(_ input: String) -> [Game] {
    let split = input.split(separator: "\n")
    return split.map(parseGame)
  }

  private static func part1(input: String) -> Int {
    let games = parseInput(input)
    print("Parsed all games:")
    for game in games {
      print(game)
    }
    return 42
  }

  // private static func part2(input: String) -> Int {
  //   print("Got input:")
  //   print(input)
  //   return 44
  // }

  static func day02() {
    let (day, year) = Aoc.getDayAndYear(
      funcName: #function, structName: "\(Self.self)")

    print("Solving \(year)/\(day)...")

    Aoc.runPart(year: year, input: "\(day)-sample", part: .one, solve: part1, output: .test)

    // Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .copy)

    // Aoc.runPart(year: year, input: "\(day)-sample", part: .two, solve: part2, output: .test)

    // Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .copy)
  }
}
