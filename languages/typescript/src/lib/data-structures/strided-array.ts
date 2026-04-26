/*
 * Util functions for strided arrays where each item spans multiple array indices (e.g. 3D points stored as [x0, y0, z0, x1, y1, z1, ...]).
 * See the KdTree data-structure for creating multi dimensional (and 1 dimensional) search trees
 * Naming conventions:
 * - Stride: The number of dimensions each item has. An array of 3d points has a stride of 3,
 *   an array of 2d points has a stride of 1, an array of scalars has a stride of 1.
 * - Item: an n dimensional item where n = stride
 * - Value: 1 scalar value with the item. An item with n dimensions will have n values.
 * - Position: The logical order of items within the array.
 * - ItemIndex: The starting array index of the item. The itemIndex = item position * stride
 * - ValueIndex: The index pointing to a specfic dimension within the item. For example, with 3d points:
 *   xValueIndex = itemIndex + 0
 *   yValueIndex = itemIndex + 1
 *   zValueIndex = itemIndex + 2
 *
 *   For example in an array with a stride of 3:
 *   data = [1, 2, 3, 11, 12, 13, 21, 22, 23, 31, 32, 33 ]
 *   The item with position 2 is [21, 22, 23]
 *   Its itemIndex = 2 * 3 = 6
 *   data = [position 0 -> 1, 2, 3, position 1, itemIndex of 3 -> 11, 12, 13, position2, itemIndex of 6 -> 21, 22, 23, position 3 -> 31, 32, 33 ]
 *   Its xValueIndex = 6 + 0 -> data[6] = 21
 *   Its yValueIndex = 6 + 1 -> data[7] = 22
 *   Its zValueIndex = 6 + 2 -> data[8] = 23
 */

import { randomInt } from "../math-util.ts"

export type Position = number

export type Index = number

export type IndexOffset = number

export type StridedCompare<T> = (
  leftValue: T,
  rightValue: T,
  leftItemIndex: Index,
  rightItemIndex: Index,
) => boolean

/*
 * return copy of n dimensional item at the specified position as an array of length n
 * where n = stride
 */
export const itemAtPosition = <T = unknown>(data: T[], stride: IndexOffset, index: Index): T[] => {
  return data.slice(index * stride, index * stride + stride)
}

/**
 * Loop over the item index for each item in the strided array
 */
export const forEachItemIndex = (
  data: unknown[] | ArrayLike<unknown>,
  stride: number,
  func: (i: Index) => void,
): void => {
  const len = Math.floor(data.length / stride)
  for (let i = 0; i < len; i++) {
    func(i * stride)
  }
}

/**
 * Mutate array in place when swapping 2 items. Preserves the properties that belong to each dimension
 */
export const swapPositions = (
  data: unknown[],
  stride: number,
  fromPosition: Position,
  toPosition: Position,
): void => {
  if (fromPosition === toPosition) {
    return
  }
  const itemIndex = fromPosition * stride
  const nextItemIndex = toPosition * stride
  for (let strideIndex = 0; strideIndex < stride; strideIndex++) {
    const tmp = data[itemIndex + strideIndex]
    data[itemIndex + strideIndex] = data[nextItemIndex + strideIndex]
    data[nextItemIndex + strideIndex] = tmp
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
    swapPositions(data, stride, itemIndex, nextItemIndex)
  }
}

/**
 * Private function to optimize quickSort when we are down to 2 items
 */
export const _sort2 = <T>(
  data: T[],
  stride: number,
  strideIndex: IndexOffset,
  compare: StridedCompare<T>,
  startPosition: Position,
): void => {
  const item1Index = startPosition * stride
  const item2Index = item1Index + stride
  const val1 = data[item1Index + strideIndex]
  const val2 = data[item2Index + strideIndex]
  if (!compare(val1, val2, item1Index, item2Index)) {
    swapPositions(data, stride, startPosition, startPosition + 1)
  }
}

/**
 * Private function to optimize quickSort when we are down to 3 items
 */
export const _sort3 = <T>(
  data: T[],
  stride: number,
  strideIndex: IndexOffset,
  compare: StridedCompare<T>,
  startPosition: Position,
): void => {
  const item1Position = startPosition
  const item2Position = startPosition + 1
  const item3Position = startPosition + 2
  const item1Index = item1Position * stride
  const item2Index = item1Index + stride
  const item3Index = item2Index + stride

  let leftItemIndex = item1Index + strideIndex
  let rightItemIndex = item2Index + strideIndex
  if (!compare(data[leftItemIndex], data[rightItemIndex], leftItemIndex, rightItemIndex)) {
    swapPositions(data, stride, item1Position, item2Position)
  }
  leftItemIndex = item2Index + strideIndex
  rightItemIndex = item3Index + strideIndex
  if (!compare(data[leftItemIndex], data[rightItemIndex], leftItemIndex, rightItemIndex)) {
    swapPositions(data, stride, item2Position, item3Position)
  }
  leftItemIndex = item1Index + strideIndex
  rightItemIndex = item2Index + strideIndex
  if (!compare(data[leftItemIndex], data[rightItemIndex], leftItemIndex, rightItemIndex)) {
    swapPositions(data, stride, item1Position, item2Position)
  }
}

/**
 * Helper function used by quickSort and quickSelect
 */
const _partition = <T>(
  data: T[],
  stride: number,
  strideIndex: IndexOffset,
  compare: StridedCompare<T>,
  loPos: Position,
  hiPos: Position,
): number => {
  const pivotPosition = randomInt(loPos, hiPos) // choose a pivot indox randomly so we avoid the worst case scenario with already sorted lists
  swapPositions(data, stride, pivotPosition, hiPos) // move our pivot to the end
  const pivotIndex = hiPos * stride
  const pivotValue = data[pivotIndex + strideIndex]
  let fromLeftPos = loPos
  let fromRightPos = hiPos - 1
  let compareIndex: Index

  while (true) {
    compareIndex = fromLeftPos * stride
    while (
      compare(data[compareIndex + strideIndex], pivotValue, compareIndex, pivotIndex) &&
      fromLeftPos <= hiPos
    ) {
      fromLeftPos++
      compareIndex += stride
    }
    compareIndex = fromRightPos * stride
    while (
      !compare(data[compareIndex + strideIndex], pivotValue, compareIndex, pivotIndex) &&
      fromRightPos >= loPos
    ) {
      fromRightPos--
      compareIndex -= stride
    }
    if (fromLeftPos > fromRightPos) {
      break
    }

    swapPositions(data, stride, fromLeftPos, fromRightPos)

    fromLeftPos++
    fromRightPos--
    if (fromLeftPos > fromRightPos) {
      break
    }
  }

  swapPositions(data, stride, fromLeftPos, hiPos)

  return fromLeftPos
}

/**
 * Sort a strided-array in place. Preservering the properties that belong to each stride
 */
export const quickSort = <T>(
  data: T[],
  stride: number,
  strideIndex: number,
  compare: StridedCompare<T>,
  loPos: Position = 0,
  hiPos: Position = Math.floor(data.length / stride) - 1,
): void => {
  if (hiPos <= loPos) {
    return
  } else if (hiPos - loPos === 1) {
    _sort2(data, stride, strideIndex, compare, loPos)
    return
  } else if (hiPos - loPos === 2) {
    _sort3(data, stride, strideIndex, compare, loPos)
    return
  }

  const pivotIndex = _partition(data, stride, strideIndex, compare, loPos, hiPos)

  quickSort(data, stride, strideIndex, compare, loPos, pivotIndex - 1)
  quickSort(data, stride, strideIndex, compare, pivotIndex + 1, hiPos)
}

/**
 * Mutate a strided-array in place until the kth position has the correct value. Preservering the properties that belong to each stride
 * The mutation behavior is used to construct KD search trees
 */
export const quickSelect = <T>(
  data: T[],
  stride: number,
  strideIndex: number,
  compare: StridedCompare<T>,
  k: Position,
  loPos: Position = 0,
  hiPos: Position = Math.floor(data.length / stride) - 1,
): void => {
  if (hiPos - loPos === 1) {
    _sort2(data, stride, strideIndex, compare, loPos)
    return
  }
  if (hiPos - loPos === 2) {
    _sort3(data, stride, strideIndex, compare, loPos)
    return
  }
  const pivotPosition = _partition(data, stride, strideIndex, compare, loPos, hiPos)
  // this is just like quick sort, except we only have to follow the partition that contains our number
  if (k < pivotPosition) {
    quickSelect(data, stride, strideIndex, compare, k, loPos, pivotPosition - 1)
  } else if (k > pivotPosition) {
    quickSelect(data, stride, strideIndex, compare, k, pivotPosition + 1, hiPos)
  }
}
