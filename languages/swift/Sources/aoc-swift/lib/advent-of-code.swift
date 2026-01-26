struct AocLib {

  static let STRUCT_PREFIX = "Year"

  static func getDayAndYear(funcName: String, structName: String) -> (String, String) {
    let funcParts = funcName.split(separator: "(")
    let day = String(funcParts.first!)
    let startIndex = structName.index(structName.startIndex, offsetBy: STRUCT_PREFIX.count)
    let year = String(structName[startIndex...])
    return (day, year)
  }

}
