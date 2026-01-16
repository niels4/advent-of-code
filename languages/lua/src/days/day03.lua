local aoc = require("lib.advent-of-code")
local su = require("lib.string-util")
local iterator = require("lib.iterator")
local parse = require("lib.parse")

local split, char_at = su.split, su.char_at
local map, sum = iterator.map, iterator.sum

local day = "day03"

print("Solving " .. day .. "...\n")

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
		if joltage > battery1 then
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
local function part1(input)
	local banks = parse_input(input)
	local joltages = map(banks, find_largest_joltage)
	return sum(joltages)
end

---@type AocSolveFunction
-- local function part2(input)
-- 	print("Part 2. Got input: " .. input)
-- 	return 44
-- end

aoc.run_part({
	input = day .. "-sample",
	part = 1,
	solve = part1,
	output = aoc.TEST,
})

aoc.run_part({
	input = day,
	part = 1,
	solve = part1,
	output = aoc.TEST,
})

-- aoc.run_part({
-- 	input = day .. "-sample",
-- 	part = 2,
-- 	solve = part2,
-- 	output = aoc.TEST,
-- })

-- aoc.run_part({
-- 	input = day,
-- 	part = 2,
-- 	solve = part2,
-- 	output = aoc.COPY,
-- })
