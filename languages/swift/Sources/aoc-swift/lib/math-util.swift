enum MathUtil {
  static func isDivisibleBy(num: Int, div: Int) -> Bool {
    return num % div == 0
  }

  static func isEven(_ num: Int) -> Bool {
    return isDivisibleBy(num: num, div: 2)
  }

  static func isOdd(_ num: Int) -> Bool {
    return !isEven(num)
  }

  static func modulo(num: Int, div: Int) -> Int {
    let remainder = num % div
    return remainder >= 0 ? remainder : div + remainder
  }
}
