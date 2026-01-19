local aoc = require("lib.advent-of-code")
local su = require("lib.string-util")
local iterator = require("lib.iterator")
local parse = require("lib.parse")

local split, char_at = su.split, su.char_at
local map, sum = iterator.map, iterator.sum

local info = debug.getinfo(1, "S")
local file_path = info.source:sub(2) -- remove '@' at start
local day, year = aoc.get_day_and_year(file_path)

print("Solving " .. year .. "/" .. day .. "...\n")

---@alias BatteryBank integer[]

local MAX_JOLTAGE = 9

---@param line string
---@return BatteryBank
local function parse_bank(line)
	local result = {}
	for i = 1, #line, 1 do
		local joltage = parse.int(char_at(line, i))
		table.insert(result, joltage)
	end
	return result
end

---@param input string
---@return BatteryBank[]
local function parse_input(input)
	local lines = split(input, "\n")
	return map(lines, parse_bank)
end

---@param bank BatteryBank
---@return integer
local function find_largest_joltage(bank)
	local battery1 = 0
	local battery1_index = 0
	local battery2 = 0

	for i = 1, #bank - 1, 1 do
		local joltage = bank[i]
		if joltage and joltage > battery1 then
			battery1 = joltage
			battery1_index = i
		end
		if battery1 >= MAX_JOLTAGE then
			break
		end
	end

	for i = battery1_index + 1, #bank, 1 do
		local joltage = bank[i]
		if joltage > battery2 then
			battery2 = joltage
		end
		if battery2 >= MAX_JOLTAGE then
			break
		end
	end

	return parse.int(tostring(battery1) .. tostring(battery2))
end

---@type AocSolveFunction
local part1 = function(input)
	local banks = parse_input(input)
	local joltages = map(banks, find_largest_joltage)
	return sum(joltages)
end

local NUM_BATTERIES = 12

---@param bank BatteryBank
---@return integer
local function find_largest_joltage_part2(bank)
	local joltages = {}
	local prev_battery_index = 0

	for current_battery_index = 1, NUM_BATTERIES, 1 do
		local current_max_joltage = 0
		local max_search_index = #bank - (NUM_BATTERIES - current_battery_index)

		for search_index = prev_battery_index + 1, max_search_index, 1 do
			local joltage = bank[search_index]
			if joltage and joltage > current_max_joltage then
				current_max_joltage = joltage
				prev_battery_index = search_index
			end
			if current_max_joltage >= MAX_JOLTAGE then
				break
			end
		end

		table.insert(joltages, current_max_joltage)
	end

	local max_joltage_strs = map(joltages, tostring)
	return parse.int(table.concat(max_joltage_strs))
end

---@type AocSolveFunction
local part2 = function(input)
	local banks = parse_input(input)
	local joltages = map(banks, find_largest_joltage_part2)
	return sum(joltages)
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
