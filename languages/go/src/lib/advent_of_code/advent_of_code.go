package advent_of_code

import (
	"aoc-go/src/lib/util"
	"fmt"
	"log"
	"path/filepath"
	"strings"
)

func Inspect(thing any) {
	fmt.Printf("%+v\n", thing)
}

type SolveFunction = func(string) any
type AocPart = int
type OutputOption = string

const (
	Print OutputOption = "print"
	Write OutputOption = "write"
	Copy  OutputOption = "copy"
	Test  OutputOption = "test"
)

type PartSolver struct {
	Year   string
	Input  string
	Part   AocPart
	Solve  SolveFunction
	Output OutputOption
}

type AocDay = func(string, string) []PartSolver

const (
	dataDir   = ".." + string(filepath.Separator) + ".." + string(filepath.Separator) + "data"
	inputDir  = "input"
	outputDir = "output"
)

func createInputPath(year string, input string) string {
	return filepath.Join(
		dataDir,
		year,
		inputDir,
		input+".input",
	)
}

func createOutputPath(year string, inputFile string, part AocPart) string {
	return filepath.Join(
		dataDir,
		year,
		outputDir,
		fmt.Sprintf("%s_%d.output", inputFile, part),
	)
}

func readInput(year string, inputFile string) string {
	inputPath := createInputPath(year, inputFile)
	return util.ReadFileAndTrim(inputPath)
}

func writeOutput(year string, inputFile string, part AocPart, result string) {
	outputPath := createOutputPath(year, inputFile, part)
	util.WriteFile(outputPath, result)
}

func readExpectedOutput(year string, inputFile string, part AocPart) string {
	outputPath := createOutputPath(year, inputFile, part)
	return util.ReadFileAndTrim(outputPath)
}

const (
	red       = "\u001b[31m"
	green     = "\u001b[32m"
	bold      = "\u001b[1m"
	reset     = "\u001b[0m"
	checkmark = "✓"
	cross     = "✗"
)

func RunPart(solver PartSolver) {
	inputContent := readInput(solver.Year, solver.Input)
	runTitle := fmt.Sprintf("output for input '%s' part %d:", solver.Input, solver.Part)

	resultAny := solver.Solve(inputContent)

	result := strings.TrimSpace(fmt.Sprintf("%v", resultAny))

	fmt.Println("")
	switch solver.Output {
	case Print:
		fmt.Printf("Printing %s/\n", runTitle)
		fmt.Println(result)

	case Copy:
		fmt.Printf("Copying %s/\n", runTitle)
		fmt.Println(result)
		util.CopyString(result)

	case Write:
		fmt.Printf("Writing to file %s/\n", runTitle)
		fmt.Println(result)
		writeOutput(solver.Year, solver.Input, solver.Part, result)

	case Test:
		expected := readExpectedOutput(solver.Year, solver.Input, solver.Part)
		if result == expected {
			fmt.Printf("%s%s%s Expected result matches %s%s\n", bold, green, checkmark, runTitle, reset)
			fmt.Println(result)
		} else {
			fmt.Printf("%s%s%s Expected result does NOT match %s%s\n", bold, red, cross, runTitle, reset)
			fmt.Println("Expected:")
			fmt.Println(expected)
			fmt.Println("Got:")
			fmt.Println(result)
		}

	default:
		log.Fatalf("Invalid output option: '%s'", solver.Output)
	}
}
