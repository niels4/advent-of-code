extension Year2025 {
  private static let dialSize = 100
  private static let startPosition = 50

  private enum Direction: String {
    case L, R
    var multiplier: Int {
      switch self {
      case .L: -1
      case .R: 1
      }
    }
  }

  private static func parseTurn(line: String.SubSequence) -> Int {
    let dirStr = String(line.first!)
    let direction = Direction(rawValue: dirStr)!
    let magnitude = Int(line.dropFirst())!
    return direction.multiplier * magnitude
  }

  private static func parseInput(input: String) -> [Int] {
    let split = input.split(separator: "\n")
    return split.map(parseTurn)
  }

  private static func doTurns(turns: [Int]) -> Int {
    var currentPosition = startPosition
    var zeroCount = 0

    for turn in turns {
      currentPosition = MathUtil.modulo(num: currentPosition + turn, div: dialSize)
      if currentPosition == 0 {
        zeroCount += 1
      }
    }

    return zeroCount
  }

  private static func part1(input: String) -> Int {
    let turns = parseInput(input: input)
    return doTurns(turns: turns)
  }

  private static func doTurnsPart2(turns: [Int]) -> Int {
    var currentPosition = startPosition
    var zeroCount = 0

    for turn in turns {
      if currentPosition + turn <= 0 {
        // we turned left and either landed on 0 or rolled past it

        if currentPosition != 0 {
          // if we weren't already on 0, then we'll have seen 0 at least once more
          zeroCount += 1
        }

        // determine how many full dial turns are left
        zeroCount += (-turn - currentPosition) / dialSize
      } else if currentPosition + turn >= dialSize {
        // we turned right and either landed on 0 or rolled past it
        zeroCount += 1

        // determine how many full dial turns are left
        zeroCount += (turn - (dialSize - currentPosition)) / dialSize
      }

      currentPosition = MathUtil.modulo(num: currentPosition + turn, div: dialSize)
    }

    return zeroCount
  }

  private static func part2(input: String) -> Int {
    let turns = parseInput(input: input)
    return doTurnsPart2(turns: turns)
  }

  static func day01() {
    let (day, year) = Aoc.getDayAndYear(funcName: #function, structName: "\(Self.self)")
    print("Solving \(year)/\(day)...")

    Aoc.runPart(year: year, input: "\(day)-sample", part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: "\(day)-sample", part: .two, solve: part2, output: .test)

    Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .test)
  }
}
