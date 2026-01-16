local aoc = require("lib.advent-of-code")

local day = "day00"

print("Solving " .. day .. "...")

---@type AocSolveFunction
local function part1(input)
	print("Got input: " .. input)
	return 42
end

---@type AocSolveFunction
-- local function part2(input)
-- 	print("Part 2. Got input: " .. input)
-- 	return 44
-- end

aoc.runPart({
	input = day .. "-sample",
	part = 1,
	solve = part1,
	output = aoc.TEST,
})

-- aoc.runPart({
-- 	input = day,
-- 	part = 1,
-- 	solve = part1,
-- 	output = aoc.COPY,
-- })

-- aoc.runPart({
-- 	input = day .. "-sample",
-- 	part = 2,
-- 	solve = part2,
-- 	output = aoc.TEST,
-- })

-- aoc.runPart({
-- 	input = day,
-- 	part = 2,
-- 	solve = part2,
-- 	output = aoc.COPY,
-- })
