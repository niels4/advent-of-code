const stride = 2 // each item in the set contains 2 values, a root and a rank

export const initDisjointSet = (size: number): number[] => {
  const data = new Array(size * stride)
  for (let index = 0; index < size; index++) {
    const arrayIndex = index * stride
    data[arrayIndex] = index // each element starts out in its own partition
    data[arrayIndex + 1] = 1 // the rank (size) of each partition starts out as 1
  }
  return data
}

export const isPartitionRoot = (data: number[], index: number): boolean => {
  const arrayIndex = index * stride
  const itemRoot = data[arrayIndex]
  return itemRoot === index
}

export const findPartition = (data: number[], index: number): number => {
  const arrayIndex = index * stride
  if (arrayIndex < 0 || arrayIndex >= data.length) {
    throw new Error(
      `index out of bounds: index of ${index} for set of size ${Math.floor(data.length / stride)}`,
    )
  }
  const itemRoot = data[arrayIndex]
  if (itemRoot === index) {
    return itemRoot
  }

  const rootIndex = findPartition(data, itemRoot)
  // update the root of our node (path compression)
  data[arrayIndex] = rootIndex

  return rootIndex
}

/*
 * Returns true if a merge happened, false if the items already belonged to the same partitions
 */
export const mergePartitions = (data: number[], index1: number, index2: number): boolean => {
  const root1 = findPartition(data, index1)
  const root2 = findPartition(data, index2)
  if (root1 === root2) {
    return false
  }

  const arrayIndex1 = root1 * stride
  const arrayIndex2 = root2 * stride
  const rank1 = data[arrayIndex1 + 1]
  const rank2 = data[arrayIndex2 + 1]
  const newRank = rank1 + rank2
  if (rank1 > rank2) {
    data[arrayIndex2] = root1
    data[arrayIndex1 + 1] = newRank
  } else {
    data[arrayIndex1] = root2
    data[arrayIndex2 + 1] = newRank
  }

  return true
}

export const isSamePartition = (data: number[], index1: number, index2: number) => {
  const root1 = findPartition(data, index1)
  const root2 = findPartition(data, index2)
  return root1 === root2
}
