local aoc = require("lib.advent-of-code")
local parse = require("lib.parse")
local iterator = require("lib.iterator")
local mu = require("lib.math") -- math utils

local sum = iterator.sum
local split = parse.split
local is_odd, is_divisible_by = mu.is_odd, mu.is_divisible_by

local day = "day02"

print("Solving " .. day .. "...")

---@class Range
---@field begin integer
---@field finish integer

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

---@param id integer
---@return boolean
local function is_invalid_id(id)
	local id_str = tostring(id)
	if is_odd(#id_str) then
		return false
	end
	local mid_index = #id_str / 2
	local first = id_str:sub(0, mid_index)
	local second = id_str:sub(mid_index + 1)
	return first == second
end

---@param id integer
---@return boolean
local function is_invalid_id_part2(id)
	local id_str = tostring(id)
	for seq_length = 1, math.floor(#id_str / 2), 1 do
		if not is_divisible_by(#id_str, seq_length) then
			goto continue
		end
		local seq = id_str:sub(0, seq_length)
		local seq_repeat = seq:rep(#id_str / seq_length)
		if seq_repeat == id_str then
			return true
		end
		::continue::
	end
	return false
end

---@param ranges Range[]
---@param is_invalid function (integer) -> boolean
---@return number[]
local function find_invalid_ids(ranges, is_invalid)
	local result = {}
	for _, range in ipairs(ranges) do
		local begin, finish = range.begin, range.finish
		for nextId = begin, finish, 1 do
			if is_invalid(nextId) then
				table.insert(result, nextId)
			end
		end
	end
	return result
end

---@type AocSolveFunction
local function part1(input)
	local ranges = parse_input(input)
	local invalid_ids = find_invalid_ids(ranges, is_invalid_id)
	return sum(invalid_ids)
end

---@type AocSolveFunction
local function part2(input)
	local ranges = parse_input(input)
	local invalid_ids = find_invalid_ids(ranges, is_invalid_id_part2)

	return sum(invalid_ids)
end

aoc.runPart({
	input = day .. "-sample",
	part = 1,
	solve = part1,
	print = false,
	copy = false,
	output = aoc.TEST,
})

aoc.runPart({
	input = day,
	part = 1,
	solve = part1,
	print = false,
	copy = false,
	output = aoc.TEST,
})

aoc.runPart({
	input = day .. "-sample",
	part = 2,
	solve = part2,
	print = true,
	copy = false,
	output = aoc.TEST,
})

-- aoc.runPart({
-- 	input = day,
-- 	part = 2,
-- 	solve = part2,
-- 	print = false,
-- 	copy = false,
-- 	output = aoc.TEST,
-- })
