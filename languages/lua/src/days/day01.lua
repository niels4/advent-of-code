local aoc = require("lib.advent-of-code")
local p = require("lib.parse")

local day = "day01"

local DIAL_SIZE = 100
local STARTING_POSITION = 50

print("Solving " .. day .. "...")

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

---@return number[]
local function parse_input(input)
	local lines = p.split(input, "\n")
	local turns = {}
	for _, line in ipairs(lines) do
		local direction = parse_direction(line:sub(1, 1))
		local magnitude = tonumber(line:sub(2))
		local turn = direction * magnitude
		table.insert(turns, turn)
	end
	return turns
end

-- const doTurnsPart1 = (turns: DialTurn[]): Integer => {
--   let currentPos = STARTING_POSITION
--   let zeros = 0
--
--   turns.forEach((turn) => {
--     const newPos = (currentPos + turn) % DIAL_SIZE
--     currentPos = newPos >= 0 ? newPos : DIAL_SIZE + newPos
--
--     if (currentPos === 0) {
--       zeros++
--     }
--   })
--
--   return zeros
-- }

---@param turns number[]
---@return number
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
local function part1(input)
	local turns = parse_input(input)
	local result = do_turns(turns)
	return result
end

---@param turns number[]
---@return number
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
local function part2(input)
	local turns = parse_input(input)
	local result = do_turns_part2(turns)
	return result
end

aoc.runPart({
	input = day .. "-sample",
	part = 1,
	solve = part1,
	print = true,
	copy = false,
	output = aoc.TEST,
})

aoc.runPart({
	input = day,
	part = 1,
	solve = part1,
	print = true,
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

aoc.runPart({
	input = day,
	part = 2,
	solve = part2,
	print = true,
	copy = false,
	output = aoc.TEST,
})
