import { quickSelect } from "./strided-array.ts"

export type NumericArray =
  | number[]
  | Int8Array
  | Uint8Array
  | Uint8ClampedArray
  | Int16Array
  | Uint16Array
  | Int32Array
  | Uint32Array
  | Float32Array
  | Float64Array
  | BigInt64Array
  | BigUint64Array

export const treeify = (
  data: NumericArray,
  stride: number,
  depth = 0,
  start = 0,
  end = Math.floor(data.length / stride) - 1,
): void => {
  if (end <= start) return
  const strideIndex = depth % stride
  const k = Math.floor((start + end) / 2)
  quickSelect(data as number[], stride, strideIndex, (a, b) => a < b, k, start, end)
  treeify(data, stride, depth + 1, start, k - 1)
  treeify(data, stride, depth + 1, k + 1, end)
}

export const nearest = (
  data: NumericArray,
  stride: number,
  query: NumericArray | number,
  depth = 0,
  start = 0,
  end = Math.floor(data.length / stride) - 1,
  best = { index: -1, distanceSquared: Infinity },
): { index: number; distanceSquared: number } => {
  if (end < start) return best
  const isIndexQuery = typeof query === "number"

  const strideIndex = depth % stride
  const k = Math.floor((start + end) / 2)

  let queryVal = 0
  let nodeVal = 0
  let distSq = 0
  for (let i = 0; i < stride; i++) {
    const val1 = (isIndexQuery ? data[query * stride + i] : query[i]) as number
    const val2 = data[k * stride + i] as number
    if (i === strideIndex) {
      queryVal = val1
      nodeVal = val2
    }
    const diff = val1 - val2
    distSq += diff * diff
  }

  if (distSq < best.distanceSquared && (!isIndexQuery || k !== query)) {
    best.distanceSquared = distSq
    best.index = k
  }

  const [near, far] =
    queryVal < nodeVal
      ? [
          { start, end: k - 1 },
          { start: k + 1, end },
        ]
      : [
          { start: k + 1, end },
          { start, end: k - 1 },
        ]

  nearest(data, stride, query, depth + 1, near.start, near.end, best)

  const planeDist = (queryVal - nodeVal) ** 2
  if (planeDist < best.distanceSquared) {
    nearest(data, stride, query, depth + 1, far.start, far.end, best)
  }

  return best
}
