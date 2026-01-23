package main

import (
	"fmt"
	"log"
	"os"
	"strings"

	aoc "aoc-go/src/lib/advent_of_code"
	y2025 "aoc-go/src/year_2025"
)

var days = map[string]aoc.AocDay{
	"2025/day01": y2025.Day01,
	"2025/day02": y2025.Day02,
	"2025/day03": y2025.Day03,
}

var invalid_args_message = `INVALID ARGS:
  ./go run <year> <day>      # run a specific day
  ./go run all               # run all days for all years

Examples:
  go run 2025 1            # run day 1 for the year 2025
  go run all               # run all days for all years
`

type aocArgs struct {
	all  bool
	year string
	day  string
}

func validateArgs(args []string) aocArgs {
	if len(args) < 2 {
		log.Fatalln(invalid_args_message)
	}

	if args[1] == "all" {
		return aocArgs{all: true}
	}

	if len(args) < 3 {
		log.Fatalln(invalid_args_message)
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

func runAllParts(parts []aoc.PartSolver) {
	for _, part := range parts {
		aoc.RunPart(part)
	}
}

func runAllDays() {
	for key, dayRunner := range days {
		yearAndDay := strings.Split(key, "/")
		year, day := yearAndDay[0], yearAndDay[1]
		if year == "" || day == "" {
			log.Fatalf("Invalid key in days map in main.go: '%s'\n", key)
		}
		runAllParts(dayRunner(year, day))
	}
}

func main() {
	args := validateArgs(os.Args)

	if args.all {
		runAllDays()
	} else {
		year, day := args.year, args.day
		runAllParts(getAocDayParts(year, day))
	}

}
