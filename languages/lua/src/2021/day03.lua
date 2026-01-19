local aoc = require("lib.advent-of-code")
local su = require("lib.string-util")
local iterator = require("lib.iterator")

local split, char_at = su.split, su.char_at
local map = iterator.map

local info = debug.getinfo(1, "S")
local file_path = info.source:sub(2) -- remove '@' at start
local day, year = aoc.get_day_and_year(file_path)

print("Solving " .. year .. "/" .. day .. "...\n")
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

---@param lines string[]
---@param keep_most boolean
---@return int
local function filter_rating(lines, keep_most)
	local width = #lines[1]
	local remaining = lines
	for i = 1, width do
		if #remaining == 1 then
			break
		end

		local count0, count1 = 0, 0
		for _, line in ipairs(remaining) do
			if char_at(line, i) == "0" then
				count0 = count0 + 1
			else
				count1 = count1 + 1
			end
		end

		local bit
		if keep_most then
			bit = count1 >= count0 and "1" or "0"
		else
			bit = count0 <= count1 and "0" or "1"
		end

		local new_remaining = {}
		for _, line in ipairs(remaining) do
			if char_at(line, i) == bit then
				table.insert(new_remaining, line)
			end
		end
		remaining = new_remaining
	end

	return tonumber(remaining[1] or "", 2) or 0
end

---@type AocSolveFunction
local part2 = function(input)
	local lines = split(input, "\n")
	local oxygen = filter_rating(lines, true)
	local co2 = filter_rating(lines, false)
	return oxygen * co2
end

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

aoc.run_part({
	year = year,
	input = day .. "-sample",
	part = 2,
	solve = part2,
	output = aoc.TEST,
})

aoc.run_part({
	year = year,
	input = day,
	part = 2,
	solve = part2,
	output = aoc.TEST,
})
