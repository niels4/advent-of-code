local aoc = require("lib.advent-of-code")
local su = require("lib.string-util")
local parse = require("lib.parse")

local split = su.split

local info = debug.getinfo(1, "S")
local file_path = info.source:sub(2) -- remove '@' at start
local day, year = aoc.get_day_and_year(file_path)

print("Solving " .. year .. "/" .. day .. "...\n")

local DIAL_SIZE = 100
local STARTING_POSITION = 50

---@param str string
---@return -1|1
local function parse_direction(str)
	if str == "R" then
		return 1
	end
	if str == "L" then
		return -1
	end
	error("Could not parse direction: " .. str)
end

---@return integer[]
local function parse_input(input)
	local lines = split(input, "\n")
	local turns = {}
	for _, line in ipairs(lines) do
		local direction = parse_direction(line:sub(1, 1))
		local magnitude = parse.int(line:sub(2))
		local turn = direction * magnitude
		table.insert(turns, turn)
	end
	return turns
end

---@param turns integer[]
---@return integer
local function do_turns(turns)
	local current_pos = STARTING_POSITION
	local zeros = 0
	for _, turn in ipairs(turns) do
		current_pos = (current_pos + turn) % DIAL_SIZE
		if current_pos == 0 then
			zeros = zeros + 1
		end
	end
	return zeros
end

---@type AocSolveFunction
local part1 = function(input)
	local turns = parse_input(input)
	local result = do_turns(turns)
	return result
end

---@param turns integer[]
---@return integer
local function do_turns_part2(turns)
	local current_pos = STARTING_POSITION
	local zeros = 0
	for _, turn in ipairs(turns) do
		local prev_pos = current_pos
		current_pos = (current_pos + turn) % DIAL_SIZE

		if prev_pos + turn <= 0 then
			-- We are turning left and either landed on 0 or rolled past it

			if prev_pos ~= 0 then
				-- If we weren't already on 0, then we'll see 0 at least once more
				zeros = zeros + 1
			end

			-- determine how many full turns are left
			zeros = zeros + math.floor((-turn - prev_pos) / DIAL_SIZE)
		elseif prev_pos + turn >= DIAL_SIZE then
			-- We are turning right and either landed on 0 or rolled past it
			zeros = zeros + 1

			-- determine how many full turns are left
			zeros = zeros + math.floor((turn - (DIAL_SIZE - prev_pos)) / DIAL_SIZE)
		end -- else we did not land on or roll past a 0
	end

	return zeros
end

---@type AocSolveFunction
local part2 = function(input)
	local turns = parse_input(input)
	local result = do_turns_part2(turns)
	return result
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
