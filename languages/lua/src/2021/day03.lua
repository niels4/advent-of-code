local aoc = require("lib.advent-of-code")
local parse = require("lib.parse")
local su = require("lib.string-util")
local iterator = require("lib.iterator")

local split, char_at = su.split, su.char_at
local map = iterator.map

local year = "2021"
local day = "day03"

print("Solving " .. day .. "...\n")

---@class ColumnSummary
---@field ones int
---@field zeros int

---@param input string
---@return ColumnSummary[]
local function summarize_columns(input)
	local lines = split(input, "\n")
	---@type ColumnSummary[]
	local summaries = {}
	for _ = 1, #lines[1] do
		table.insert(summaries, { ones = 0, zeros = 0 })
	end
	for _, line in ipairs(lines) do
		for col = 1, #line do
			if not summaries[col] then
				error("This shouldn't happen")
			end
			local digit = char_at(line, col)
			if digit == "0" then
				summaries[col].zeros = summaries[col].zeros + 1
			elseif digit == "1" then
				summaries[col].ones = summaries[col].ones + 1
			end
		end
	end
	return summaries
end

---@param column ColumnSummary
---@return "0" | "1"
local function get_gamma_digit(column)
	local zeros, ones = column.zeros, column.ones
	return zeros > ones and "0" or "1"
end

---@param column ColumnSummary
---@return "0" | "1"
local function get_epsilon_digit(column)
	local zeros, ones = column.zeros, column.ones
	return zeros < ones and "0" or "1"
end

---@type AocSolveFunction
local part1 = function(input)
	local summaries = summarize_columns(input)

	local gamma_rate_digits = map(summaries, get_gamma_digit)
	local gamma_rate = tonumber(table.concat(gamma_rate_digits), 2) or 0

	local epsilon_rate_digits = map(summaries, get_epsilon_digit)
	local epsilon_rate = tonumber(table.concat(epsilon_rate_digits), 2) or 0

	return gamma_rate * epsilon_rate
end

-- ---@type AocSolveFunction
-- local part2 = function(input)
-- 	print("Part 2. Got input: " .. input)
-- 	return 44
-- end

aoc.run_part({
	year = year,
	input = day .. "-sample",
	part = 1,
	solve = part1,
	output = aoc.TEST,
})

aoc.run_part({
	year = year,
	input = day,
	part = 1,
	solve = part1,
	output = aoc.TEST,
})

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
