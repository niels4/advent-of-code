extension Year2025 {
  static func day01() {
    let (day, year) = Aoc.getDayAndYear(funcName: #function, structName: "\(Self.self)")
    print("Solving \(year)/\(day)...")

    func part1(input: String) -> Int {
      print("Got input:")
      print(input)
      let rem = -2 % 100
      print("REM: \(rem)")
      return 3
    }

    Aoc.runPart(year: year, input: "\(day)-sample", part: .one, solve: part1, output: .test)

    // Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .test)
  }
}
