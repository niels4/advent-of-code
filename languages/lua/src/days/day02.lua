local aoc = require("lib.advent-of-code")

local day = "day02"

local function part1(input)
	print("Got input: " .. input)
	return 42
end

aoc.runPart({
	input = day,
	part = 1,
	solve = part1,
	print = true,
})
