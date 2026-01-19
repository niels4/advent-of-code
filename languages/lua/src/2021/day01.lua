local aoc = require("lib.advent-of-code")
local parse = require("lib.parse")
local su = require("lib.string-util")
local iterator = require("lib.iterator")

local split = su.split
local map = iterator.map

local info = debug.getinfo(1, "S")
local file_path = info.source:sub(2) -- remove '@' at start
local day, year = aoc.get_day_and_year(file_path)

print("Solving " .. year .. "/" .. day .. "...\n")

---@param input string
---@return int[]
local function parse_input(input)
	local lines = split(input, "\n")
	return map(lines, parse.int)
end

---@param measurements int[]
---@return int
local function count_increases(measurements)
	local count = 0

	---@type int?
	local prev_value = nil

	for _, value in ipairs(measurements) do
		if prev_value ~= nil and value > prev_value then
			count = count + 1
		end
		prev_value = value
	end

	return count
end

---@type AocSolveFunction
local part1 = function(input)
	local measurements = parse_input(input)
	return count_increases(measurements)
end

local DATA_WINDOW_SIZE = 3

---@param measurements int[]
---@return int[]
local function sum_windows(measurements)
	local window_sums = {}

	for window_start, _ in ipairs(measurements) do
		if window_start - 2 + DATA_WINDOW_SIZE > #measurements then
			break
		end

		local current_sum = 0

		for window_offset = 0, DATA_WINDOW_SIZE - 1 do
			local value = measurements[window_start + window_offset] or 0
			current_sum = current_sum + value
		end

		table.insert(window_sums, current_sum)
	end

	return window_sums
end

---@type AocSolveFunction
local part2 = function(input)
	local measurements = parse_input(input)
	local window_sums = sum_windows(measurements)
	return count_increases(window_sums)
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
