package main

import (
	aoc "aoc-go/src/lib/advent_of_code"
	"fmt"
)

var Day01 aoc.AocDay = func(year string, day string) []aoc.PartSolver {
	fmt.Printf("Solving %s/%s...\n", year, day)

	var part1 aoc.SolveFunction = func(input string) any {
		println("Got input:")
		println(input)
		return 42
	}

	// var part2 aoc.SolveFunction = func(input string) any {
	// 	println("Got input:")
	// 	println(input)
	// 	return 44
	// }

	return []aoc.PartSolver{
		{
			Year:   year,
			Input:  fmt.Sprintf("%s-sample", day),
			Part:   1,
			Solve:  part1,
			Output: aoc.Test,
		},

		// {
		// 	Year:   year,
		// 	Input:  day,
		// 	Part:   1,
		// 	Solve:  part1,
		// 	Output: aoc.Copy,
		// },

		// {
		// 	Year:   year,
		// 	Input:  fmt.Sprintf("%s-sample", day),
		// 	Part:   2,
		// 	Solve:  part2,
		// 	Output: aoc.Test,
		// },

		// {
		// 	Year:   year,
		// 	Input:  day,
		// 	Part:   2,
		// 	Solve:  part2,
		// 	Output: aoc.Copy,
		// },
	}
}
