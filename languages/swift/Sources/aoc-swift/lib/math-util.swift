enum MathUtil {
  static func modulo(num: Int, div: Int) -> Int {
    let remainder = num % div
    return remainder >= 0 ? remainder : div + remainder
  }
}
