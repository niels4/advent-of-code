package year_2025

import (
	aoc "aoc-go/src/lib/advent_of_code"
	mu "aoc-go/src/lib/math_util"
	"aoc-go/src/lib/parse"
	"fmt"
	"log"
	"strings"
)

var Day01 aoc.AocDay = func(year string, day string) []aoc.PartSolver {

	const (
		DIAL_SIZE      = 100
		START_POSITION = 50
	)

	type dialTurn = int

	parseDirection := func(directionByte byte) int {
		switch directionByte {
		case 'L':
			return -1
		case 'R':
			return 1
		}
		log.Fatalf("Could not parse direction from '%c'\n", directionByte)
		return 0
	}

	parseDialTurn := func(line string) dialTurn {
		directionByte := line[0]
		magnitudeStr := line[1:]
		direction := parseDirection(directionByte)
		magnitude := parse.Int(magnitudeStr)
		return direction * magnitude
	}

	parseInput := func(input string) []dialTurn {
		lines := strings.Split(input, "\n")

		turns := make([]dialTurn, 0, len(lines))
		for _, line := range lines {
			turns = append(turns, parseDialTurn(line))
		}

		return turns
	}

	doTurns := func(turns []dialTurn) int {
		zeros := 0
		position := START_POSITION

		for _, turn := range turns {
			position = mu.Modulu(position+turn, DIAL_SIZE)
			if position == 0 {
				zeros++
			}
		}

		return zeros
	}

	fmt.Printf("Solving %s/%s...\n", year, day)

	var part1 aoc.SolveFunction = func(input string) any {
		turns := parseInput(input)
		return doTurns(turns)
	}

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
	}
}
