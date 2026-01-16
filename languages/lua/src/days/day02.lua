local aoc = require("lib.advent-of-code")
local parse = require("lib.parse")
local iterator = require("lib.iterator")
local mu = require("lib.math") -- math utils

local sum = iterator.sum
local split = parse.split
local isOdd = mu.isOdd

local day = "day02"

print("Solving " .. day .. "...")

---@class Range
---@field begin number
---@field finish number

---@param str string
---@return Range
local function parse_range(str)
	local rangeParts = split(str, "-")
	return {
		begin = tonumber(rangeParts[1]),
		finish = tonumber(rangeParts[2]),
	}
end

---@param str string
---@return Range[]
local function parse_input(str)
	local range_strs = split(str, ",")
	local result = {}

	for _, range_str in ipairs(range_strs) do
		table.insert(result, parse_range(range_str))
	end

	return result
end

---@param id number
---@return boolean
local function is_invalid_id(id)
	local id_str = tostring(id)
	if isOdd(#id_str) then
		return false
	end
	local mid_index = #id_str / 2
	local first = id_str:sub(0, mid_index)
	local second = id_str:sub(mid_index + 1)
	return first == second
end

---@param ranges Range[]
---@return number[]
local function find_invalid_ids(ranges)
	local result = {}
	for _, range in ipairs(ranges) do
		local begin, finish = range.begin, range.finish
		for nextId = begin, finish, 1 do
			if is_invalid_id(nextId) then
				table.insert(result, nextId)
			end
		end
	end
	return result
end

---@type AocSolveFunction
local function part1(input)
	local ranges = parse_input(input)
	local invalid_ids = find_invalid_ids(ranges)
	return sum(invalid_ids)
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
	print = false,
	copy = false,
	output = aoc.TEST,
})

-- aoc.runPart({
-- 	input = day,
-- 	part = 1,
-- 	solve = part1,
-- 	print = true,
-- 	copy = true,
-- 	output = aoc.WRITE,
-- })

-- aoc.runPart({
-- 	input = day .. "-sample",
-- 	part = 2,
-- 	solve = part2,
-- 	print = false,
-- 	copy = false,
-- 	output = aoc.TEST,
-- })

-- aoc.runPart({
-- 	input = day,
-- 	part = 2,
-- 	solve = part2,
-- 	print = true,
-- 	copy = true,
-- 	output = aoc.WRITE,
-- })
