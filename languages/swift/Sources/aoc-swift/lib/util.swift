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

  static func writeFile(withPath url: URL, content: String) {
    do {
      try content.write(to: url, atomically: true, encoding: .utf8)
    } catch {
      fatalError("Failed to write file: \(error)")
    }
  }
}
