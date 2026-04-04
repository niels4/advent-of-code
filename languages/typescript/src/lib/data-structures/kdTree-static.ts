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

export type NumericValue = number | bigint

export type NumericArray =
  | number[]
  | bigint[]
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
