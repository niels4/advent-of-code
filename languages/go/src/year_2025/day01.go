package year_2025

import (
	aoc "aoc-go/src/lib/advent_of_code"
	"fmt"
)

var Day01 aoc.AocDay = func(year string, day string) []aoc.PartSolver {
	fmt.Printf("Solving for %s/%s...", year, day)

	var part1 aoc.SolveFunction = func(input string) any {
		fmt.Println("Got input:")
		fmt.Println(input)
		return 42
	}

	result := []aoc.PartSolver{}

	result = append(result, aoc.PartSolver{
		Year:   year,
		Input:  fmt.Sprintf("%s-sample", day),
		Part:   1,
		Solve:  part1,
		Output: aoc.Test,
	})

	result = append(result, aoc.PartSolver{
		Year:   year,
		Input:  day,
		Part:   1,
		Solve:  part1,
		Output: aoc.Test,
	})

	return result
}
