local aoc = require("lib.advent-of-code")

local day = "day01"

print("Solving " .. day)

local function part1(input)
	print("Got input: " .. input)
	return 42
end

aoc.runPart({
	input = day .. "-sample",
	part = 1,
	solve = part1,
	print = true,
})
