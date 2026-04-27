/**
 * A KD Tree built on a static-sized array. Points cannot be added or removed.
 *
 * Data Layout:
 * - Expects a strided array where each point spans multiple elements
 *   (e.g., [x, y, z, x, y, z, ...]).
 *
 * Behavior:
 * - `treeify` mutates the strided array in-place.
 * - This follows the same logic as Quicksort; the array is partitioned
 *   recursively to build an implicit search tree without extra pointers.
 *
 * Note:
 * - A `treeify` with a stride of 1 (1D data) is functionally equivalent
 *   to building a Binary Search Tree (BST) within an array.
 */

import { quickSelect } from "./strided-array.ts"
import type { NumericArray, NumericValue } from "./types.ts"

export const treeify = (
  data: NumericArray,
  stride: number,
  depth = 0,
  start = 0,
  end = Math.floor(data.length / stride) - 1,
): void => {
  if (end <= start) {
    return
  }
  const strideIndex = depth % stride
  const k = Math.floor((start + end) / 2)
  quickSelect(
    data as number[],
    stride,
    (li, ri) => data[li + strideIndex] < data[ri + strideIndex],
    k,
    start,
    end,
  )
  treeify(data, stride, depth + 1, start, k - 1)
  treeify(data, stride, depth + 1, k + 1, end)
}

export type NearestFilter = (bestValue: NumericValue, bestIndex: number) => boolean

export type BestResult = {
  distSq: number
  index: number
}

const computeDistanceSquared = <T extends NumericValue>(
  data: T[],
  stride: number,
  index: number,
  query: T[],
): number => {
  let distSq: NumericValue = 0
  for (let i = 0; i < stride; i++) {
    distSq += (data[index * stride + i] - query[i]) ** 2
  }
  return distSq
}

export const findNearest = <T extends NumericValue>(
  data: T[],
  stride: number,
  query: T[],
  filter?: NearestFilter,
  depth = 0,
  start = 0,
  end = Math.floor(data.length / stride) - 1,
  best: BestResult = { distSq: Infinity, index: -1 },
): BestResult => {
  if (end < start) {
    return best
  }
  const strideIndex = depth % stride
  const k = Math.floor((start + end) / 2)
  const distSq = computeDistanceSquared(data, stride, k, query)
  if (distSq < best.distSq && (!filter || filter(distSq, k))) {
    best.distSq = distSq
    best.index = k
  }

  const itemCompareValue = data[k * stride + strideIndex]
  const queryCompareValue = query[strideIndex]

  const distToPlaneSquared = (itemCompareValue - queryCompareValue) ** 2

  const searchLeft = query[strideIndex] < data[k * stride + strideIndex]
  const searchBoth = distToPlaneSquared < distSq || best.index === -1

  if (searchLeft || searchBoth) {
    findNearest(data, stride, query, filter, depth + 1, start, k - 1, best)
  }
  if (!searchLeft || searchBoth) {
    findNearest(data, stride, query, filter, depth + 1, k + 1, end, best)
  }

  return best
}
