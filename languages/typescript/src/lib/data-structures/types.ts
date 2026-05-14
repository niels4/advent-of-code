export type FloatArray = number[] | Float32Array | Float64Array

export type IntArray =
  | bigint[]
  | Int8Array
  | Uint8Array
  | Uint8ClampedArray
  | Int16Array
  | Uint16Array
  | Int32Array
  | Uint32Array
  | BigInt64Array
  | BigUint64Array

export type NumericArray = FloatArray | IntArray

export type NumericValue = NumericArray[number]
