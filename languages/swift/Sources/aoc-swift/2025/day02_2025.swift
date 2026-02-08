extension Year2025 {
  private struct IdRange: CustomStringConvertible {
    var start: Int
    var end: Int

    static func fromString(_ str: Substring) -> IdRange {
      let parts = str.split(separator: "-")
      return IdRange(start: Int(parts.first!)!, end: Int(parts.last!)!)
    }

    var description: String {
      "{\(start)-\(end)}"
    }
  }

  private static func parseInput(input: String) -> [IdRange] {
    input.split(separator: ",").map(IdRange.fromString)
  }

  private static func findInvalidIds(ranges: [IdRange], isInvalidId: (Int) -> Bool) -> [Int] {
    ranges.flatMap { range in
      (range.start...range.end).filter(isInvalidId)
    }
  }

  private static func isInvalidIdPart1(id: Int) -> Bool {
    let idStr = String(id)
    guard MathUtil.isEven(idStr.count) else {
      return false
    }

    let midIndex = idStr.index(idStr.startIndex, offsetBy: idStr.count / 2)
    let first = idStr[..<midIndex]
    let second = idStr[midIndex...]
    return first == second
  }

  private static func part1(input: String) -> Int {
    let ranges = parseInput(input: input)
    return findInvalidIds(ranges: ranges, isInvalidId: isInvalidIdPart1).reduce(0, +)
  }

  private static func isInvalidIdPart2(id: Int) -> Bool {
    let idStr = String(id)
    let idLength = idStr.count
    guard idLength >= 2 else {
      return false
    }

    for seqLength in 1...idLength / 2 {
      guard MathUtil.isDivisibleBy(num: idLength, div: seqLength) else {
        continue
      }

      let seqIndex = idStr.index(idStr.startIndex, offsetBy: seqLength)
      let seq = String(idStr[..<seqIndex])
      let seqRepeated = String(repeating: seq, count: idLength / seqLength)

      if seqRepeated == idStr {
        return true
      }
    }

    return false
  }

  private static func part2(input: String) -> Int {
    let ranges = parseInput(input: input)
    return findInvalidIds(ranges: ranges, isInvalidId: isInvalidIdPart2).reduce(0, +)
  }

  static func day02() {
    let (day, year) = Aoc.getDayAndYear(funcName: #function, structName: "\(Self.self)")
    print("Solving \(year)/\(day)...")

    Aoc.runPart(year: year, input: "\(day)-sample", part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: "\(day)-sample", part: .two, solve: part2, output: .test)

    Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .test)
  }
}
