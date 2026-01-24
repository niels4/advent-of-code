package year_2025

import (
	aoc "aoc-go/src/lib/advent_of_code"
	"aoc-go/src/lib/iterator"
	mu "aoc-go/src/lib/math_util"
	"aoc-go/src/lib/parse"
	"fmt"
	"strconv"
	"strings"
)

var Day02 aoc.AocDay = func(year string, day string) {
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

	type InvalidItTest = func(int) bool

	var isInvalidIdPart1 InvalidItTest = func(id int) bool {
		idStr := fmt.Sprintf("%d", id)
		if mu.IsOdd(len(idStr)) {
			return false
		}

		midIndex := len(idStr) / 2
		first := idStr[:midIndex]
		second := idStr[midIndex:]

		return first == second
	}

	var findInvalidIds = func(ranges []IdRange, isInvalid InvalidItTest) []int {
		invalidIds := []int{}
		for _, r := range ranges {
			for id := r.start; id <= r.end; id++ {
				if isInvalid(id) {
					invalidIds = append(invalidIds, id)
				}
			}
		}
		return invalidIds
	}

	var part1 aoc.SolveFunction = func(input string) any {
		ranges := parseInput(input)
		ids := findInvalidIds(ranges, isInvalidIdPart1)
		return iterator.SumInts(ids)
	}

	var isInvalidIdPart2 InvalidItTest = func(id int) bool {
		idStr := strconv.Itoa(id)
		maxSeqLength := len(idStr) / 2
		for seqLength := 1; seqLength <= maxSeqLength; seqLength++ {
			if !mu.IsDivisibleBy(len(idStr), seqLength) {
				continue
			}
			seq := idStr[:seqLength]
			seqRepeated := strings.Repeat(seq, len(idStr)/seqLength)
			if seqRepeated == idStr {
				return true
			}
		}
		return false
	}

	var part2 aoc.SolveFunction = func(input string) any {
		ranges := parseInput(input)
		ids := findInvalidIds(ranges, isInvalidIdPart2)
		return iterator.SumInts(ids)
	}

	aoc.RunPart(aoc.RunPartArgs{
		Year:   year,
		Input:  fmt.Sprintf("%s-sample", day),
		Part:   1,
		Solve:  part1,
		Output: aoc.Test,
	})

	aoc.RunPart(aoc.RunPartArgs{
		Year:   year,
		Input:  day,
		Part:   1,
		Solve:  part1,
		Output: aoc.Test,
	})

	aoc.RunPart(aoc.RunPartArgs{
		Year:   year,
		Input:  fmt.Sprintf("%s-sample", day),
		Part:   2,
		Solve:  part2,
		Output: aoc.Test,
	})

	aoc.RunPart(aoc.RunPartArgs{
		Year:   year,
		Input:  day,
		Part:   2,
		Solve:  part2,
		Output: aoc.Test,
	})
}
