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

---@enum Direction
local Direction = {
	forward = "forward",
	down = "down",
	up = "up",
}

---@class Command
---@field direction Direction
---@field magnitude int

---@class ShipStatus
---@field position int
---@field depth int

---@param str? string
---@return Direction
local function parse_direction(str)
	local direction = Direction[str]
	if direction == nil then
		error("Could not parse direction: " .. str)
	end
	return direction
end

---@param line string
---@return Command
local function parse_command(line)
	local parts = split(line, " ")
	return {
		direction = parse_direction(parts[1]),
		magnitude = parse.int(parts[2]),
	}
end

---@param input string
---@return Command[]
local function parse_input(input)
	local lines = split(input, "\n")
	return map(lines, parse_command)
end

---@param commands Command[]
---@return ShipStatus
local function process_commands(commands)
	local position = 0
	local depth = 0

	for _, command in ipairs(commands) do
		if command.direction == Direction.forward then
			position = position + command.magnitude
		elseif command.direction == Direction.down then
			depth = depth + command.magnitude
		elseif command.direction == Direction.up then
			depth = depth - command.magnitude
		end
	end

	return {
		position = position,
		depth = depth,
	}
end

---@type AocSolveFunction
local part1 = function(input)
	local commands = parse_input(input)
	local ship_status = process_commands(commands)
	return ship_status.position * ship_status.depth
end

---@param commands Command[]
---@return ShipStatus
local function process_commands_part2(commands)
	local aim = 0
	local position = 0
	local depth = 0

	for _, command in ipairs(commands) do
		if command.direction == Direction.forward then
			position = position + command.magnitude
			depth = depth + aim * command.magnitude
		elseif command.direction == Direction.down then
			aim = aim + command.magnitude
		elseif command.direction == Direction.up then
			aim = aim - command.magnitude
		end
	end

	return {
		position = position,
		depth = depth,
	}
end

---@type AocSolveFunction
local part2 = function(input)
	local commands = parse_input(input)
	local ship_status = process_commands_part2(commands)
	return ship_status.position * ship_status.depth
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
