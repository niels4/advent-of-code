extension Year202X {
  private static func part1(input: String) -> Int {
    print("Got input:")
    print(input)
    return 42
  }

  // private static func part2(input: String) -> Int {
  //   print("Got input:")
  //   print(input)
  //   return 44
  // }

  static func day01() {
    let (day, year) = Aoc.getDayAndYear(funcName: #function, structName: "\(Self.self)")
    print("Solving \(year)/\(day)...")

    Aoc.runPart(year: year, input: "\(day)-sample", part: .one, solve: part1, output: .test)

    // Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .copy)

    // Aoc.runPart(year: year, input: "\(day)-sample", part: .two, solve: part2, output: .test)

    // Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .copy)
  }
}
