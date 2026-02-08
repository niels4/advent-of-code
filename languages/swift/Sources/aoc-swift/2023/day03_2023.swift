extension Year2023 {
  private struct SchematicNumber {
    let value: Int
    let start: Int
    let end: Int
  }

  private struct SchematicPart {
    let symbol: Character
    let location: Int
  }

  private struct Schematic {
    let numbers: [[SchematicNumber]]  // number locations for each row
    let parts: [[SchematicPart]]  // column location of each part per row
  }

  private static func parseLine(_ line: Substring) -> ([SchematicNumber], [SchematicPart]) {
    let numberPattern = /\d+/  // match a continuous string of digits
    let partPattern = /[^\d.]/  // don't match digits or '.' characters

    let numbers = line.matches(of: numberPattern).map { match in
      SchematicNumber(
        value: Int(match.output)!,
        start: line.distance(from: line.startIndex, to: match.range.lowerBound),
        end: line.distance(from: line.startIndex, to: match.range.upperBound) - 1,
      )
    }

    let parts = line.matches(of: partPattern).map { match in
      SchematicPart(
        symbol: match.output.first!,
        location: line.distance(from: line.startIndex, to: match.range.lowerBound),
      )
    }

    return (numbers, parts)
  }

  private static func parseInput(_ input: String) -> Schematic {
    let (numbers, parts) = unzip(input.split(separator: "\n").map(parseLine))
    return Schematic(numbers: numbers, parts: parts)
  }

  private static func part1(input: String) -> Int {
    let schematic = parseInput(input)
    print("parsed schematic:")
    print(schematic)
    return 42
  }

  // private static func part2(input: String) -> Int {
  //   print("Got input:")
  //   print(input)
  //   return 44
  // }

  static func day03() {
    let (day, year) = Aoc.getDayAndYear(funcName: #function, structName: "\(Self.self)")
    print("Solving \(year)/\(day)...")

    Aoc.runPart(year: year, input: "\(day)-sample", part: .one, solve: part1, output: .test)

    // Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .copy)

    // Aoc.runPart(year: year, input: "\(day)-sample", part: .two, solve: part2, output: .test)

    // Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .copy)
  }
}
