package year_2025

import (
	aoc "aoc-go/src/lib/advent_of_code"
	"aoc-go/src/lib/iterator"
	"aoc-go/src/lib/parse"
	"fmt"
	"strconv"
	"strings"
)

var Day03 aoc.AocDay = func(year string, day string) {
	fmt.Printf("Solving %s/%s...\n", year, day)

	const MAX_JOLTAGE = 9

	type BatteryBank = []int

	parseBatteryBank := func(line string) BatteryBank {
		row := []int{}

		for _, char := range line {
			row = append(row, parse.Int(string(char)))
		}

		return row
	}

	parseInput := func(input string) []BatteryBank {
		lines := strings.Split(input, "\n")

		rows := make([]BatteryBank, 0, len(lines))
		for _, line := range lines {
			rows = append(rows, parseBatteryBank(line))
		}

		return rows
	}

	findLargestJoltage := func(bank BatteryBank) int {
		joltage1 := 0
		joltage1Index := -1
		joltage2 := 0

		for i := 0; i < len(bank)-1; i++ {
			joltage := bank[i]
			if joltage > joltage1 {
				joltage1 = joltage
				joltage1Index = i
			}
			if joltage >= MAX_JOLTAGE {
				break
			}
		}

		for i := joltage1Index + 1; i < len(bank); i++ {
			joltage := bank[i]
			if joltage > joltage2 {
				joltage2 = joltage
			}
			if joltage >= MAX_JOLTAGE {
				break
			}
		}

		return parse.Int(fmt.Sprintf("%d%d", joltage1, joltage2))
	}

	var part1 aoc.SolveFunction = func(input string) any {
		banks := parseInput(input)
		joltages := []int{}
		for _, bank := range banks {
			joltages = append(joltages, findLargestJoltage(bank))
		}
		return iterator.SumInts(joltages)
	}

	const NUM_BATTERIES = 12

	findLargestJoltagePart2 := func(bank BatteryBank) int {
		joltages := []int{}
		prevMaxIndex := -1

		for batteryIndex := range NUM_BATTERIES {
			curMaxJoltage := 0
			for searchIndex := prevMaxIndex + 1; searchIndex < len(bank)-(NUM_BATTERIES-batteryIndex-1); searchIndex++ {
				joltage := bank[searchIndex]
				if joltage > curMaxJoltage {
					curMaxJoltage = joltage
					prevMaxIndex = searchIndex
				}
				if joltage >= MAX_JOLTAGE {
					break
				}
			}
			joltages = append(joltages, curMaxJoltage)
		}

		joltageStrs := []string{}
		for _, joltage := range joltages {
			joltageStrs = append(joltageStrs, strconv.Itoa(joltage))
		}

		return parse.Int(strings.Join(joltageStrs, ""))
	}

	var part2 aoc.SolveFunction = func(input string) any {
		banks := parseInput(input)
		joltages := []int{}
		for _, bank := range banks {
			joltages = append(joltages, findLargestJoltagePart2(bank))
		}
		return iterator.SumInts(joltages)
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
