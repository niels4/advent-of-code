/*
 * Util functions for strided arrays where each item spans multiple elements (e.g. 3D points stored as [x, y, z, x, y, z, ...]).
 */

import { randomInt } from "node:crypto"

/**
 * Loop over the starting index for each element in the strided array
 */
export const forEachIndex = (data: unknown[], stride: number, func: (i: number) => void): void => {
  const len = Math.floor(data.length / stride)
  for (let i = 0; i < len; i++) {
    func(i * stride)
  }
}

/**
 * Shuffle a strided-array in place. Preservering the properties that belong to each stride
 */
export const shuffle = (data: unknown[], stride = 1): void => {
  const len = Math.floor(data.length / stride)
  const maxIndex = len - 1
  const tmp: unknown[] = new Array(stride)
  for (let itemIndex = 0; itemIndex < maxIndex; itemIndex++) {
    const dataIndex = itemIndex * stride
    const nextDataIndex = randomInt(itemIndex, maxIndex) * stride
    for (let strideIndex = 0; strideIndex < stride; strideIndex++) {
      tmp[strideIndex] = data[dataIndex + strideIndex]
      data[dataIndex + strideIndex] = data[nextDataIndex + strideIndex]
      data[nextDataIndex + strideIndex] = tmp[strideIndex]
    }
  }
}
