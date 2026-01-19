local aoc = require("lib.advent-of-code")

local year = "2025"
local day = "day00"

print("Solving " .. day .. "...\n")

---@type AocSolveFunction
local part1 = function(input)
	print("Got input: ")
	print(input)
	return 42
end

-- ---@type AocSolveFunction
-- local part2 = function(input)
--	print("Got input: ")
--	print(input)
-- 	return 44
-- end

aoc.run_part({
	year = year,
	input = day .. "-sample",
	part = 1,
	solve = part1,
	output = aoc.TEST,
})

-- aoc.run_part({
--  year = year,
-- 	input = day,
-- 	part = 1,
-- 	solve = part1,
-- 	output = aoc.COPY,
-- })

-- aoc.run_part({
--  year = year,
-- 	input = day .. "-sample",
-- 	part = 2,
-- 	solve = part2,
-- 	output = aoc.TEST,
-- })

-- aoc.run_part({
--  year = year,
-- 	input = day,
-- 	part = 2,
-- 	solve = part2,
-- 	output = aoc.COPY,
-- })
