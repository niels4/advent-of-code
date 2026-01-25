@main
struct aoc_swift {
    static func main() {
        let args = CommandLine.arguments.dropFirst() // skip executable name

        guard args.count >= 1 else {
            fatalError("Usage: swift run aoc-swift <year> <day>")
        }

        let year = args.first!
        print("Hello, \(year)!")
    }
}
