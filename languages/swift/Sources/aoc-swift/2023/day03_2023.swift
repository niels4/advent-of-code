extension Year2023 {
  private struct SchematicNumber {
    let value: Int
    let start: Int
    let end: Int
  }

  private struct SchematicSymbol {
    let value: Character
    let location: Int
  }

  private struct Schematic {
    let numbers: [[SchematicNumber]]  // number locations for each row
    let symbols: [[SchematicSymbol]]  // column location of each part per row
  }

  private static func parseLine(_ line: Substring) -> ([SchematicNumber], [SchematicSymbol]) {
    let numberPattern = /\d+/  // match a continuous string of digits
    let partPattern = /[^\d.]/  // don't match digits or '.' characters

    let numbers = line.matches(of: numberPattern).map { match in
      SchematicNumber(
        value: Int(match.output)!,
        start: line.distance(from: line.startIndex, to: match.range.lowerBound),
        end: line.distance(from: line.startIndex, to: match.range.upperBound) - 1,
      )
    }

    let symbols = line.matches(of: partPattern).map { match in
      SchematicSymbol(
        value: match.output.first!,
        location: line.distance(from: line.startIndex, to: match.range.lowerBound),
      )
    }

    return (numbers, symbols)
  }

  private static func parseInput(_ input: String) -> Schematic {
    let (numbers, symbols) = unzip(input.split(separator: "\n").map(parseLine))
    return Schematic(numbers: numbers, symbols: symbols)
  }

  private static func isSymbolAdjacent(number: SchematicNumber, symbols: [SchematicSymbol]) -> Bool
  {
    let range = (number.start - 1)...(number.end + 1)
    return symbols.contains { range.contains($0.location) }
  }

  private static func isNumberAPart(schematic: Schematic, rowIndex: Int, number: SchematicNumber)
    -> Bool
  {
    let adjacentRows = max(0, rowIndex - 1)...min(schematic.symbols.count - 1, rowIndex + 1)
    return adjacentRows.contains {
      isSymbolAdjacent(number: number, symbols: schematic.symbols[$0])
    }
  }

  private static func findAllPartNumbers(schematic: Schematic) -> [Int] {
    schematic.numbers.enumerated().flatMap { index, row in
      row
        .filter { isNumberAPart(schematic: schematic, rowIndex: index, number: $0) }
        .map { $0.value }
    }
  }

  private static func part1(input: String) -> Int {
    let schematic = parseInput(input)
    let partNumbers = findAllPartNumbers(schematic: schematic)
    return partNumbers.reduce(0, +)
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

    Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .test)

    // Aoc.runPart(year: year, input: "\(day)-sample", part: .two, solve: part2, output: .test)

    // Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .copy)
  }
}
