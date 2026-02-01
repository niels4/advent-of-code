import Foundation

extension Year2023 {
  static func day01() {
    let (day, year) = Aoc.getDayAndYear(funcName: #function, structName: "\(Self.self)")
    print("Solving \(year)/\(day)...")

    let firstDigitPattern = /^[^\d]*(\d)/
    let lastDigitPattern = /(\d)[^\d]*$/

    func part1(input: String) -> Int {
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

    let wordMap: [String: Int] = [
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

    let wordPattern = #"\d|\#(wordMap.keys.joined(separator: "|"))"#
    let firstPattern = try! NSRegularExpression(pattern: wordPattern)
    let lastPattern = try! NSRegularExpression(pattern: ".*(" + wordPattern + ")")

    func part2(input: String) -> Int {
      let lines = input.split(separator: "\n")

      let numbers = lines.map { line -> Int in
        let lineStr = String(line)
        let range = NSRange(lineStr.startIndex..., in: lineStr)

        let match1 = firstPattern.firstMatch(in: lineStr, range: range)!
        let match2 = lastPattern.firstMatch(in: lineStr, range: range)!

        let d1Range = Range(match1.range(at: 0), in: lineStr)!
        let d2Range = Range(match2.range(at: 1), in: lineStr)!

        let d1String = String(lineStr[d1Range])
        let d2String = String(lineStr[d2Range])

        let d1 = Int(d1String) ?? wordMap[d1String]!
        let d2 = Int(d2String) ?? wordMap[d2String]!

        return d1 * 10 + d2
      }

      return numbers.reduce(0, +)
    }

    Aoc.runPart(year: year, input: "\(day)-sample1", part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: "\(day)-sample2", part: .two, solve: part2, output: .test)

    Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .test)
  }
}
