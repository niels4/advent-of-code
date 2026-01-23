package math_util

func Modulu(num int, div int) int {
	remainder := num % div
	result := remainder
	if result < 0 {
		result += div
	}
	return result
}

func IsDivisibleBy(num int, div int) bool {
	return num%div == 0
}

func IsEven(num int) bool {
	return IsDivisibleBy(num, 2)
}

func IsOdd(num int) bool {
	return !IsEven(num)
}
