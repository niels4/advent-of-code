extension Year2025 {
  static func day01() {
    let (day, year) = Aoc.getDayAndYear(funcName: #function, structName: "\(Self.self)")
    print("Solving \(year)/\(day)...")

    let dialSize = 100
    let startPosition = 50

    enum Direction: Int, CaseIterable {
      case L = -1  // swiftlint:disable:this identifier_name
      case R = 1  // swiftlint:disable:this identifier_name

      static func fromString(_ str: String) -> Direction {
        guard let direction = Self.allCases.first(where: { String(describing: $0) == str }) else {
          fatalError("Could not parse direction from string '\(str)'")
        }
        return direction
      }
    }

    func parseTurn(line: String.SubSequence) -> Int {
      let dirStr = String(line.first!)
      let direction = Direction.fromString(dirStr)
      let magnitude = Int(line.dropFirst())!
      return direction.rawValue * magnitude
    }

    func parseInput(input: String) -> [Int] {
      let split = input.split(separator: "\n")
      return split.map(parseTurn)
    }

    func doTurns(turns: [Int]) -> Int {
      var currentPosition = startPosition
      var zeroCount = 0

      turns.forEach({ turn in
        currentPosition = (currentPosition + turn) % dialSize
        if currentPosition == 0 {
          zeroCount += 1
        }
      })

      return zeroCount
    }

    func part1(input: String) -> Int {
      let turns = parseInput(input: input)
      return doTurns(turns: turns)
    }

    Aoc.runPart(year: year, input: "\(day)-sample", part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .test)
  }
}
