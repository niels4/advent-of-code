package main

import (
	"fmt"
	"log"
	"os"

	aoc "aoc-go/src/lib/advent_of_code"
	y2025 "aoc-go/src/year_2025"
)

var days = map[string]aoc.AocDay{
	"2025/day01": y2025.Day01,
	"2025/day02": y2025.Day02,
	"2025/day03": y2025.Day03,
}

type aocArgs struct {
	year string
	day  string
}

func validateArgs(args []string) aocArgs {
	if len(args) < 3 {
		log.Fatalln("FATAL ERROR:\nMust supply 2 arguments:\ngo run ./src <year> <day>\nEG: go run ./src 2025 day01")
	}
	return aocArgs{year: args[1], day: args[2]}
}

func getAocDayParts(year string, day string) []aoc.PartSolver {
	key := fmt.Sprintf("%s/%s", year, day)

	aocDay := days[key]

	if aocDay == nil {
		log.Fatalf("FATAL ERROR:\n'%s' day entry does not exist for year/day\nDid you forget to add it to the days map in main.go?\n", key)
	}

	return aocDay(year, day)
}

func main() {
	args := validateArgs(os.Args)
	year, day := args.year, args.day

	dayParts := getAocDayParts(year, day)

	for _, part := range dayParts {
		aoc.RunPart(part)
	}
}
