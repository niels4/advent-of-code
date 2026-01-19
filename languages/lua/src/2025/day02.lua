local aoc = require("lib.advent-of-code")
local iterator = require("lib.iterator")
local parse = require("lib.parse")
local su = require("lib.string-util")
local mu = require("lib.math-util")

local sum, map = iterator.sum, iterator.map
local split = su.split
local is_odd, is_divisible_by = mu.is_odd, mu.is_divisible_by

local info = debug.getinfo(1, "S")
local file_path = info.source:sub(2) -- remove '@' at start
local day, year = aoc.get_day_and_year(file_path)

print("Solving " .. year .. "/" .. day .. "...\n")

---@class Range
---@field begin integer
---@field finish integer

---@param str string
---@return Range
local function parse_range(str)
	local range_parts = split(str, "-")
	return {
		begin = parse.int(range_parts[1]),
		finish = parse.int(range_parts[2]),
	}
end

---@param str string
---@return Range[]
local function parse_input(str)
	local range_strs = split(str, ",")
	return map(range_strs, parse_range)
end

---@param id integer
---@return boolean
local function is_invalid_id(id)
	local id_str = tostring(id)
	if is_odd(#id_str) then
		return false
	end
	local mid_index = math.floor(#id_str / 2)
	local first = id_str:sub(1, mid_index)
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
		local seq = id_str:sub(1, seq_length)
		local seq_repeat = seq:rep(math.floor(#id_str / seq_length))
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
local part1 = function(input)
	local ranges = parse_input(input)
	local invalid_ids = find_invalid_ids(ranges, is_invalid_id)
	return sum(invalid_ids)
end

---@type AocSolveFunction
local part2 = function(input)
	local ranges = parse_input(input)
	local invalid_ids = find_invalid_ids(ranges, is_invalid_id_part2)
	return sum(invalid_ids)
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
