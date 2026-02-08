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

    return grab
  }

  private static func parseGame(_ line: Substring) -> Game {
    line.split(separator: ";").map(parseGrab)
  }

  private static func parseInput(_ input: String) -> [Game] {
    input.split(separator: "\n").map(parseGame)
  }

  private static let maxGrab = Grab(red: 12, green: 13, blue: 14)

  private static func isGrabPossible(_ grab: Grab) -> Bool {
    grab.red <= maxGrab.red
      && grab.green <= maxGrab.green
      && grab.blue <= maxGrab.blue
  }

  private static func isGamePossible(_ game: Game) -> Bool {
    game.allSatisfy(isGrabPossible)
  }

  private static func findPossibleGameIds(games: [Game]) -> [Int] {
    games.enumerated().compactMap { index, game in
      isGamePossible(game) ? index + 1 : nil
    }
  }

  private static func part1(input: String) -> Int {
    let games = parseInput(input)
    let possibleGameIds = findPossibleGameIds(games: games)
    return possibleGameIds.reduce(0, +)
  }

  private static func findMinColors(game: Game) -> Grab {
    var minColors = Grab()
    for grab in game {
      minColors.red = max(minColors.red, grab.red)
      minColors.green = max(minColors.green, grab.green)
      minColors.blue = max(minColors.blue, grab.blue)
    }
    return minColors
  }

  private static func calculateGrabPower(grab: Grab) -> Int {
    grab.red * grab.green * grab.blue
  }

  private static func calculateGamePower(_ game: Game) -> Int {
    let minColors = findMinColors(game: game)
    return calculateGrabPower(grab: minColors)
  }

  private static func part2(input: String) -> Int {
    let games = parseInput(input)
    let gamePowers = games.map(calculateGamePower)
    return gamePowers.reduce(0, +)
  }

  static func day02() {
    let (day, year) = Aoc.getDayAndYear(
      funcName: #function, structName: "\(Self.self)")

    print("Solving \(year)/\(day)...")

    Aoc.runPart(year: year, input: "\(day)-sample", part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: "\(day)-sample", part: .two, solve: part2, output: .test)

    Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .test)
  }
}
