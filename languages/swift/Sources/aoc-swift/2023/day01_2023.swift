extension Year2023 {

  private static func part1(input: String) -> Int {
    let firstDigitPattern = /^[^\d]*(\d)/
    let lastDigitPattern = /(\d)[^\d]*$/

    let lines = input.split(separator: "\n")

    let numbers = lines.compactMap { line -> Int? in
      guard let match1 = line.firstMatch(of: firstDigitPattern),
        let match2 = line.firstMatch(of: lastDigitPattern)
      else {
        return nil
      }

      let d1 = String(match1.1)
      let d2 = String(match2.1)
      return Int(d1 + d2)
    }

    return numbers.reduce(0, +)
  }
  private static let wordMap: [String: Int] = [
    "one": 1,
    "two": 2,
    "three": 3,
    "four": 4,
    "five": 5,
    "six": 6,
    "seven": 7,
    "eight": 8,
    "nine": 9,
  ]

  private static func part2(input: String) -> Int {
    let wordPattern = #"\d|"# + wordMap.keys.joined(separator: "|")
    let firstWordPattern = try! Regex(wordPattern)
    let lastWordPattern = try! Regex(".*(" + wordPattern + ")")
    let lines = input.split(separator: "\n")

    let numbers = lines.map { line -> Int in
      let match1 = line.firstMatch(of: firstWordPattern)!
      let match2 = line.firstMatch(of: lastWordPattern)!

      let d1String = String(match1.output[0].substring!)
      let d2String = String(match2.output[1].substring!)

      let d1 = Int(d1String) ?? wordMap[d1String]!
      let d2 = Int(d2String) ?? wordMap[d2String]!

      return d1 * 10 + d2
    }

    return numbers.reduce(0, +)
  }

  static func day01() {
    let (day, year) = Aoc.getDayAndYear(funcName: #function, structName: "\(Self.self)")
    print("Solving \(year)/\(day)...")

    Aoc.runPart(year: year, input: "\(day)-sample1", part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: "\(day)-sample2", part: .two, solve: part2, output: .test)

    Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .test)
  }
}
