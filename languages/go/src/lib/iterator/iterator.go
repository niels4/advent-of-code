package iterator

func SumInts(ints []int) int {
	result := 0

	for _, val := range ints {
		result += val
	}

	return result
}
