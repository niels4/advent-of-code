func unzip<A, B>(_ pairs: [(A, B)]) -> ([A], [B]) {
  var firsts: [A] = []
  var seconds: [B] = []

  for (a, b) in pairs {
    firsts.append(a)
    seconds.append(b)
  }

  return (firsts, seconds)
}
