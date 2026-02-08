extension Year2025 {
  private typealias Joltage = Int
  private typealias BatteryBank = [Joltage]

  private static let maxJoltage = 9

  private static func parseBatteryBank(_ line: Substring) -> BatteryBank {
    line.compactMap { $0.wholeNumberValue }
  }

  private static func parseInput(_ input: String) -> [BatteryBank] {
    input.split(separator: "\n").map(parseBatteryBank)
  }

  private static func findMaxJoltage(in bank: BatteryBank, from start: Int, to end: Int) -> (
    value: Joltage, index: Int
  ) {
    let (index, value) = bank[start..<end]
      .enumerated()  // swiftlint:disable:this unused_enumerated - index is being used in the destructure
      .max { $0.element < $1.element }!
    return (value, index + start)
  }

  private static func findLargestJoltage(_ bank: BatteryBank) -> Joltage {
    let (joltage1, joltage1Index) = findMaxJoltage(in: bank, from: 0, to: bank.count - 1)
    let (joltage2, _) = findMaxJoltage(in: bank, from: joltage1Index + 1, to: bank.count)
    return joltage1 * 10 + joltage2
  }

  private static func part1(input: String) -> Int {
    let banks = parseInput(input)
    let largestJoltages = banks.map(findLargestJoltage)
    return largestJoltages.reduce(0, +)
  }

  private static let numBatteries = 12

  private static func findLargestJoltagePart2(_ bank: BatteryBank) -> Joltage {
    struct SearchState {
      var batteries: [Joltage] = []
      var prevIndex: Int = -1
    }

    let resultState = (0..<numBatteries).reduce(into: SearchState()) { state, batteryIndex in
      let end = bank.count - (numBatteries - 1 - batteryIndex)
      let (value, index) = findMaxJoltage(in: bank, from: state.prevIndex + 1, to: end)
      state.batteries.append(value)
      state.prevIndex = index
    }

    return resultState.batteries.reduce(0) { position, digit in position * 10 + digit }
  }

  private static func part2(input: String) -> Int {
    let banks = parseInput(input)
    let largestJoltages = banks.map(findLargestJoltagePart2)
    return largestJoltages.reduce(0, +)
  }

  static func day03() {
    let (day, year) = Aoc.getDayAndYear(funcName: #function, structName: "\(Self.self)")
    print("Solving \(year)/\(day)...")

    Aoc.runPart(year: year, input: "\(day)-sample", part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: day, part: .one, solve: part1, output: .test)

    Aoc.runPart(year: year, input: "\(day)-sample", part: .two, solve: part2, output: .test)

    Aoc.runPart(year: year, input: day, part: .two, solve: part2, output: .test)
  }
}
