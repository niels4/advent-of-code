package math_util

func Modulu(num int, div int) int {
	remainder := num % div
	result := remainder
	if result < 0 {
		result += div
	}
	return result
}
