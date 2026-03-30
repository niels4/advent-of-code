/*
 * A D-ary heap can have better performance in most situations, but I like the simplicity of a binary heap
 * and its all I will need for these advent of code problems
 */

const bubbleUp = (data: number[], index: number) => {
  if (index === 0) {
    return
  }
  const curValue = data[index]
  const parentIndex = (index - 1) >> 1
  const parentValue = data[parentIndex]
  if (curValue < parentValue) {
    data[parentIndex] = curValue
    data[index] = parentValue
    bubbleUp(data, parentIndex)
  }
}

const pushDown = (data: number[], index: number) => {
  if (index >= data.length - 1) {
    return
  }
  const parentVal = data[index]
  const leftIndex = index * 2 + 1
  const rightIndex = leftIndex + 1
  const leftVal = data[leftIndex]
  const rightVal = data[rightIndex]
  if (parentVal <= (leftVal ?? Infinity) && parentVal <= (rightVal ?? Infinity)) {
    return
  }
  if (leftVal <= (rightVal ?? Infinity)) {
    data[index] = leftVal
    data[leftIndex] = parentVal
    pushDown(data, leftIndex)
  } else {
    data[index] = rightVal
    data[rightIndex] = parentVal
    pushDown(data, rightIndex)
  }
}

export const heapify = (data: number[]): void => {
  const lastParentIndex = (data.length >> 1) - 1
  for (let i = lastParentIndex; i >= 0; i--) {
    pushDown(data, i)
  }
}

export const push = (data: number[], value: number): void => {
  data.push(value)
  bubbleUp(data, data.length - 1)
}

export const pop = (data: number[]): number | undefined => {
  const result = data[0]
  if (data.length > 1) {
    data[0] = data.pop()!
    pushDown(data, 0)
  } else {
    data.length = 0
  }
  return result
}

export const peek = (data: number[]): number | undefined => {
  return data[0]
}
