package year_2025

import (
	aoc "aoc-go/src/lib/advent_of_code"
	mu "aoc-go/src/lib/math_util"
	"aoc-go/src/lib/parse"
	"fmt"
	"log"
	"runtime"
	"strings"
)

func Day01(year string, day string) {
	pc, _, _, _ := runtime.Caller(0)
	fn := runtime.FuncForPC(pc)
	fullName := fn.Name()
	fmt.Println("fullName:", fullName)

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

	var part1 aoc.SolveFunction = func(input string) any {
		turns := parseInput(input)
		return doTurns(turns)
	}

	doTurnsPart2 := func(turns []dialTurn) int {
		zeros := 0
		position := START_POSITION

		for _, turn := range turns {
			prevPosition := position
			position = mu.Modulu(position+turn, DIAL_SIZE)

			if prevPosition+turn <= 0 {
				// we turned left and either landed on 0 or rolled over 0

				// if we weren't already on a 0, then we'll have seen at least 1 more 0
				if prevPosition != 0 {
					zeros++
				}

				// determine how many full turns remain
				zeros += (-turn - prevPosition) / DIAL_SIZE
			} else if prevPosition+turn >= DIAL_SIZE {
				// we turned right and either landed on 0 or rolled over 0
				zeros++

				// determine how many full turns remain
				zeros += (turn - (DIAL_SIZE - prevPosition)) / DIAL_SIZE
			} // else we didn't land on or roll over 0
		}

		return zeros
	}

	var part2 aoc.SolveFunction = func(input string) any {
		turns := parseInput(input)
		return doTurnsPart2(turns)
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
