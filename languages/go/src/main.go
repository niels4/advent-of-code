package main

import (
	"fmt"
	"os"

	aoc "aoc-go/src/lib/advent_of_code"
	y2025 "aoc-go/src/year_2025"
)

var days = map[string]aoc.AocDay{
	"2025/day01": y2025.Day01,
	"2025/day02": y2025.Day01,
	"2025/day10": y2025.Day01,
}

func main() {
	year := os.Args[1]
	day := os.Args[2]
	key := fmt.Sprintf("%s/%s", year, day)
	fmt.Printf("key: %s\n", key)

	aoc_day := days[key]
	day_result := aoc_day(year, day)
	for _, part := range day_result {
		aoc.RunPart(part)
	}
}
