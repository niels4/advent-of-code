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

    func isInvalidId(id: Int) -> Bool {
      let idStr = String(id)
      guard idStr.count % 2 == 0 else {
        return false
      }
      let midOffset = idStr.count / 2
      let midIndex = idStr.index(idStr.startIndex, offsetBy: midOffset)

      let first = idStr[..<midIndex]
      let second = idStr[midIndex...]
      return first == second
    }

    func findInvalidIds(ranges: [Range]) -> [Int] {
      var invalidIds: [Int] = []
      for range in ranges {
        for id in range.start...range.end where isInvalidId(id: id) {
          invalidIds.append(id)
        }
      }
      return invalidIds
    }

    func part1(input: String) -> Int {
      let ranges = parseInput(input: input)
      let invalidIds = findInvalidIds(ranges: ranges)
      return invalidIds.reduce(0, +)
    }

    // func part2(input: String) -> Int {
    //   print("Got input:")
    //   print(input)
    //   return 44
    // }

    Aoc.runPart(year: year, input: "\(day)-sample", part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .test)

    // Aoc.runPart(year: year, input: "\(day)-sample", part: .two, solve: part2, output: .test)

    // Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .copy)
  }
}
