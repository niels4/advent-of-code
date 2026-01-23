package year_2025

import (
	aoc "aoc-go/src/lib/advent_of_code"
	"aoc-go/src/lib/iterator"
	"aoc-go/src/lib/parse"
	"fmt"
	"strings"
)

var Day02 aoc.AocDay = func(year string, day string) []aoc.PartSolver {
	fmt.Printf("Solving %s/%s...\n", year, day)

	type IdRange struct {
		start int
		end   int
	}

	var parseRange = func(line string) IdRange {
		rangeParts := strings.Split(line, "-")
		return IdRange{
			start: parse.Int(rangeParts[0]),
			end:   parse.Int(rangeParts[1]),
		}
	}

	var parseInput = func(input string) []IdRange {
		lines := strings.Split(input, ",")

		ranges := make([]IdRange, 0, len(lines))
		for _, line := range lines {
			ranges = append(ranges, parseRange(line))
		}

		return ranges
	}

	var isInvalidId = func(id int) bool {
		idStr := fmt.Sprintf("%d", id)
		midIndex := len(idStr) / 2
		first := idStr[:midIndex]
		second := idStr[midIndex:]
		return first == second
	}

	var findInvalidIds = func(ranges []IdRange) []int {
		invalidIds := []int{}
		for _, r := range ranges {
			for id := r.start; id <= r.end; id++ {
				if isInvalidId(id) {
					invalidIds = append(invalidIds, id)
				}
			}
		}
		return invalidIds
	}

	var part1 aoc.SolveFunction = func(input string) any {
		ranges := parseInput(input)
		println("Got ranges:")
		aoc.Inspect(ranges)
		ids := findInvalidIds(ranges)
		return iterator.SumInts(ids)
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

		{
			Year:   year,
			Input:  day,
			Part:   1,
			Solve:  part1,
			Output: aoc.Test,
		},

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
