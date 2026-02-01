extension Year2025 {
  static func day02() {
    let (day, year) = Aoc.getDayAndYear(funcName: #function, structName: "\(Self.self)")
    print("Solving \(year)/\(day)...")

    struct Range: CustomStringConvertible {
      var start: Int
      var end: Int

      static func fromString<S: StringProtocol>(_ str: S) -> Range {
        let rangeParts = str.split(separator: "-")
        return Range(start: Int(rangeParts.first!)!, end: Int(rangeParts.last!)!)
      }

      var description: String {
        "{\(start)-\(end)}"
      }
    }

    func parseInput(input: String) -> [Range] {
      return input.split(separator: ",").map(Range.fromString)
    }

    typealias InvalidIdTest = (Int) -> Bool

    func isInvalidIdPart1(id: Int) -> Bool {
      let idStr = String(id)
      guard MathUtil.isEven(idStr.count) else {
        return false
      }
      let midOffset = idStr.count / 2
      let midIndex = idStr.index(idStr.startIndex, offsetBy: midOffset)

      let first = idStr[..<midIndex]
      let second = idStr[midIndex...]
      return first == second
    }

    func findInvalidIds(ranges: [Range], isInvalidId: InvalidIdTest) -> [Int] {
      var invalidIds: [Int] = []
      for range in ranges {
        for id in range.start...range.end where isInvalidId(id) {
          invalidIds.append(id)
        }
      }
      return invalidIds
    }

    func part1(input: String) -> Int {
      let ranges = parseInput(input: input)
      let invalidIds = findInvalidIds(ranges: ranges, isInvalidId: isInvalidIdPart1)
      return invalidIds.reduce(0, +)
    }

    func isInvalidIdPart2(id: Int) -> Bool {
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
        let repeatCount = idLength / seqLength
        let seqRepeated = String(repeating: seq, count: repeatCount)
        if seqRepeated == idStr {
          return true
        }
      }

      return false
    }

    func part2(input: String) -> Int {
      let ranges = parseInput(input: input)
      let invalidIds = findInvalidIds(ranges: ranges, isInvalidId: isInvalidIdPart2)
      return invalidIds.reduce(0, +)
    }

    Aoc.runPart(year: year, input: "\(day)-sample", part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: "\(day)-sample", part: .two, solve: part2, output: .test)

    Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .test)
  }
}
