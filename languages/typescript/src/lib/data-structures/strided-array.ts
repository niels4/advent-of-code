/*
 * Util functions for strided arrays where each item spans multiple elements (e.g. 3D points stored as [x, y, z, x, y, z, ...]).
 * See the KdTree data-structure for creating multi dimensional (and 1 dimensional) search trees
 */

import { randomInt } from "../math-util.ts"

/*
 * return an n dimensional vector at the specified index
 * where n = stride
 */
export const itemAtIndex = <T = unknown>(data: T[], stride: number, index: number): T[] => {
  return data.slice(index * stride, index * stride + stride)
}

/**
 * Loop over the starting index for each element in the strided array
 */
export const forEachIndex = (
  data: unknown[] | ArrayLike<unknown>,
  stride: number,
  func: (i: number) => void,
): void => {
  const len = Math.floor(data.length / stride)
  for (let i = 0; i < len; i++) {
    func(i * stride)
  }
}

/**
 * Mutate array in place when swapping 2 values. Preserves the properties that belong to each stride
 */
export const swap = (data: unknown[], stride: number, fromIndex: number, toIndex: number): void => {
  if (fromIndex === toIndex) {
    return
  }
  const dataIndex = fromIndex * stride
  const nextDataIndex = toIndex * stride
  const tmp = new Array(stride)
  for (let strideIndex = 0; strideIndex < stride; strideIndex++) {
    tmp[strideIndex] = data[dataIndex + strideIndex]
    data[dataIndex + strideIndex] = data[nextDataIndex + strideIndex]
    data[nextDataIndex + strideIndex] = tmp[strideIndex]
  }
}

/**
 * Shuffle a strided-array in place. Preservering the properties that belong to each stride
 */
export const shuffle = (data: unknown[], stride = 1): void => {
  const len = Math.floor(data.length / stride)
  const maxIndex = len - 1
  for (let itemIndex = 0; itemIndex <= maxIndex; itemIndex++) {
    const nextItemIndex = randomInt(itemIndex, maxIndex)
    swap(data, stride, itemIndex, nextItemIndex)
  }
}

/**
 * Private function to optimize quickSort when we are down to 2 elements
 */
const _sort2 = <T>(
  data: T[],
  stride: number,
  strideIndex: number,
  compare: (l: T, r: T) => boolean,
  startIndex: number,
): void => {
  const val1 = data[startIndex * stride + strideIndex]
  const val2 = data[(startIndex + 1) * stride + strideIndex]
  if (!compare(val1, val2)) {
    swap(data, stride, startIndex, startIndex + 1)
  }
}

/**
 * Private function to optimize quickSort when we are down to 3 elements
 */
const _sort3 = <T>(
  data: T[],
  stride: number,
  strideIndex: number,
  compare: (l: T, r: T) => boolean,
  startIndex: number,
): void => {
  const a = startIndex
  const b = startIndex + 1
  const c = startIndex + 2
  if (!compare(data[a * stride + strideIndex], data[b * stride + strideIndex])) {
    swap(data, stride, a, b)
  }
  if (!compare(data[b * stride + strideIndex], data[c * stride + strideIndex])) {
    swap(data, stride, b, c)
  }
  if (!compare(data[a * stride + strideIndex], data[b * stride + strideIndex])) {
    swap(data, stride, a, b)
  }
}

/**
 * Helper function used by quickSort and quickSelect
 */
const _partition = <T>(
  data: T[],
  stride: number,
  strideIndex: number,
  compare: (l: T, r: T) => boolean,
  lo: number,
  hi: number,
): number => {
  const pivotIndex = randomInt(lo, hi)
  swap(data, stride, pivotIndex, hi)
  const pivotValue = data[hi * stride + strideIndex]
  let fromLeft = lo
  let fromRight = hi - 1

  while (true) {
    while (compare(data[fromLeft * stride + strideIndex], pivotValue) && fromLeft <= hi) {
      fromLeft++
    }
    while (!compare(data[fromRight * stride + strideIndex], pivotValue) && fromRight >= lo) {
      fromRight--
    }
    if (fromLeft > fromRight) {
      break
    }

    swap(data, stride, fromLeft, fromRight)

    fromLeft++
    fromRight--
    if (fromLeft > fromRight) {
      break
    }
  }

  swap(data, stride, fromLeft, hi)

  return fromLeft
}

/**
 * Sort a strided-array in place. Preservering the properties that belong to each stride
 */
export const quickSort = <T>(
  data: T[],
  stride: number,
  strideIndex: number,
  compare: (l: T, r: T) => boolean,
  lo = 0,
  hi = Math.floor(data.length / stride) - 1,
): void => {
  if (hi <= lo) {
    return
  } else if (hi - lo === 1) {
    _sort2(data, stride, strideIndex, compare, lo)
    return
  } else if (hi - lo === 2) {
    _sort3(data, stride, strideIndex, compare, lo)
    return
  }

  const pivotIndex = _partition(data, stride, strideIndex, compare, lo, hi)

  quickSort(data, stride, strideIndex, compare, lo, pivotIndex - 1)
  quickSort(data, stride, strideIndex, compare, pivotIndex + 1, hi)
}

/**
 * Mutate a strided-array in place until the kth index has the correct value. Preservering the properties that belong to each stride
 * The mutation behavior is used to construct KD search trees
 */
export const quickSelect = <T>(
  data: T[],
  stride: number,
  strideIndex: number,
  compare: (l: T, r: T) => boolean,
  k: number,
  lo = 0,
  hi = Math.floor(data.length / stride) - 1,
): void => {
  if (hi <= lo) {
    return
  }
  if (hi - lo === 1) {
    _sort2(data, stride, strideIndex, compare, lo)
    return
  }
  if (hi - lo === 2) {
    _sort3(data, stride, strideIndex, compare, lo)
    return
  }
  const pivotIndex = _partition(data, stride, strideIndex, compare, lo, hi)
  // this is just like quick sort, except we only have to follow the partition that contains our number
  if (k < pivotIndex) {
    quickSelect(data, stride, strideIndex, compare, k, lo, pivotIndex - 1)
  } else if (k > pivotIndex) {
    quickSelect(data, stride, strideIndex, compare, k, pivotIndex + 1, hi)
  }
}
