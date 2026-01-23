package advent_of_code

import "fmt"

type SolveFunction = func(string) any
type OutputOption = string

var Print OutputOption = "print"
var Write OutputOption = "write"
var Copy OutputOption = "copy"
var Test OutputOption = "test"

type PartSolver struct {
	Year   string
	Input  string
	Part   int
	Solve  SolveFunction
	Output OutputOption
}

type AocDay = func(string, string) []PartSolver

func RunPart(solver PartSolver) {
	input := "Running runner"
	result := solver.Solve(input)
	fmt.Printf("Got result for %s/%s...\n", solver.Year, solver.Input)
	fmt.Printf("%v\n", result)
}
