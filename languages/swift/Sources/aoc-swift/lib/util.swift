import Foundation

enum util {
  static func readFile(withPath url: URL) -> String {
    let content: String

    do {
      content = try String(contentsOf: url, encoding: .utf8)
    } catch {
      fatalError("Failed to read file at \(url.path): \(error)")
    }

    return content
  }

  static func readFileAndTrim(withPath url: URL) -> String {
    return readFile(withPath: url).trimmingCharacters(in: .whitespacesAndNewlines)
  }
}
