/*
 * A D-ary heap can have better performance in most situations, but I like the simplicity of a binary heap
 * and its all I will need for these advent of code problems
 */

type BubbleUpCompare = (l: number, r: number) => boolean

const bubbleUpMinCompare: BubbleUpCompare = (l, r) => l < r
const bubbleUpMaxCompare: BubbleUpCompare = (l, r) => r < l

const bubbleUp = (data: number[], index: number, compare: BubbleUpCompare) => {
  if (index === 0) {
    return
  }
  const curValue = data[index]
  const parentIndex = (index - 1) >> 1
  const parentValue = data[parentIndex]
  if (compare(curValue, parentValue)) {
    data[parentIndex] = curValue
    data[index] = parentValue
    bubbleUp(data, parentIndex, compare)
  }
}

type PushDownCompare = (l: number, r?: number) => boolean
const pushDownMinCompare: PushDownCompare = (l, r = Infinity) => l <= r
const pushDownMaxCompare: PushDownCompare = (l, r = -Infinity) => r <= l

const pushDown = (data: number[], index: number, compare: PushDownCompare) => {
  // nothing to push down if its one of the last 2 items
  if (index >= data.length - 1) {
    return
  }
  const parentVal = data[index]
  const leftIndex = index * 2 + 1
  const rightIndex = leftIndex + 1
  const leftVal = data[leftIndex]
  const rightVal = data[rightIndex]
  if (compare(parentVal, leftVal) && compare(parentVal, rightVal)) {
    return
  }
  if (compare(leftVal, rightVal)) {
    data[index] = leftVal
    data[leftIndex] = parentVal
    pushDown(data, leftIndex, compare)
  } else {
    data[index] = rightVal
    data[rightIndex] = parentVal
    pushDown(data, rightIndex, compare)
  }
}

export const heapify = (data: number[], maxHeap = false): void => {
  const compare = maxHeap ? pushDownMaxCompare : pushDownMinCompare
  const lastParentIndex = (data.length >> 1) - 1
  for (let i = lastParentIndex; i >= 0; i--) {
    pushDown(data, i, compare)
  }
}

export const push = (data: number[], value: number, maxHeap = false): void => {
  const compare = maxHeap ? bubbleUpMaxCompare : bubbleUpMinCompare
  data.push(value)
  bubbleUp(data, data.length - 1, compare)
}

export const pop = (data: number[], maxHeap = false): number | undefined => {
  const compare = maxHeap ? pushDownMaxCompare : pushDownMinCompare
  const result = data[0]
  if (data.length > 1) {
    data[0] = data.pop()!
    pushDown(data, 0, compare)
  } else {
    data.length = 0
  }
  return result
}

export const peek = (data: number[]): number | undefined => {
  return data[0]
}
