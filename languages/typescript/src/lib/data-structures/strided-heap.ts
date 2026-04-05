/*
 * A D-ary heap can have better performance in most situations, but I like the simplicity of a binary heap
 * and its all I will need for these advent of code problems
 */

import { itemAtIndex, swap } from "./strided-array.ts"

type ItemCompare = (index1: number, index2: number) => boolean
type ValueCompare = (l: number, r?: number) => boolean

const bubbleUpMinCompare: ValueCompare = (l, r = Infinity) => l < r
const bubbleUpMaxCompare: ValueCompare = (l, r = -Infinity) => !bubbleUpMinCompare(l, r)

const bubbleUp = (data: number[], stride: number, itemIndex: number, compare: ItemCompare) => {
  if (itemIndex === 0) {
    return
  }

  const parentIndex = (itemIndex - 1) >> 1
  if (compare(itemIndex, parentIndex)) {
    swap(data, stride, itemIndex, parentIndex)
    bubbleUp(data, stride, parentIndex, compare)
  }
}

const pushDownMinCompare: ValueCompare = (l, r = Infinity) => l <= r
const pushDownMaxCompare: ValueCompare = (l, r = -Infinity) => !pushDownMinCompare(l, r)

const pushDown = (data: number[], stride: number, itemIndex: number, compare: ItemCompare) => {
  const numItems = Math.floor(data.length / stride)
  // nothing to push down if its one of the last 2 items
  if (itemIndex >= numItems - 1) {
    return
  }
  const leftIndex = itemIndex * 2 + 1
  const rightIndex = leftIndex + 1
  if (compare(itemIndex, leftIndex) && compare(itemIndex, rightIndex)) {
    return
  }
  if (compare(leftIndex, rightIndex)) {
    swap(data, stride, itemIndex, leftIndex)
    pushDown(data, stride, leftIndex, compare)
  } else {
    swap(data, stride, itemIndex, rightIndex)
    pushDown(data, stride, rightIndex, compare)
  }
}

const stridedCompare = (
  data: number[],
  stride: number,
  strideIndex: number,
  valueCompare: ValueCompare,
): ItemCompare => {
  return (index1, index2) => {
    const val1 = data[index1 * stride + strideIndex]
    const val2 = data[index2 * stride + strideIndex]
    return valueCompare(val1, val2)
  }
}

export const heapify = (data: number[], stride: number, strideIndex: number, maxHeap = false): void => {
  const valueCompare = maxHeap ? pushDownMaxCompare : pushDownMinCompare
  const compare = stridedCompare(data, stride, strideIndex, valueCompare)
  const numItems = Math.floor(data.length / stride)
  const lastParentIndex = (numItems >> 1) - 1
  for (let itemIndex = lastParentIndex; itemIndex >= 0; itemIndex--) {
    pushDown(data, stride, itemIndex, compare)
  }
}

export const push = (
  data: number[],
  stride: number,
  strideIndex: number,
  value: number[],
  maxHeap = false,
): void => {
  const valueCompare = maxHeap ? bubbleUpMaxCompare : bubbleUpMinCompare
  const compare = stridedCompare(data, stride, strideIndex, valueCompare)
  for (let i = 0; i < stride; i++) {
    data.push(value[i])
  }
  const itemIndex = Math.floor(data.length / stride) - 1
  bubbleUp(data, stride, itemIndex, compare)
}

export const pop = (
  data: number[],
  stride: number,
  strideIndex: number,
  maxHeap = false,
): number[] | undefined => {
  const valueCompare = maxHeap ? pushDownMaxCompare : pushDownMinCompare
  const compare = stridedCompare(data, stride, strideIndex, valueCompare)
  const lastIndex = Math.floor(data.length / stride) - 1
  if (data.length === 0) {
    return undefined
  }

  const result = peek(data, stride)
  if (data.length > 1) {
    swap(data, stride, 0, lastIndex)
    data.length -= stride
    pushDown(data, stride, 0, compare)
  } else {
    data.length = 0
  }
  return result
}

export const peek = (data: number[], stride: number): number[] | undefined => {
  return itemAtIndex(data, stride, 0)
}
