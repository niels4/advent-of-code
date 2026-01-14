local util = require("lib.util")

local data_dir = "../../data/"
local output_dir = data_dir .. "output/"
local input_dir = data_dir .. "input/"
local function create_input_path(input_name)
	return input_dir .. input_name .. ".input"
end
local function create_output_path(input_name, part)
	return output_dir .. input_name .. "_" .. part .. ".output"
end

local red = "\u{001B}[31m"
local green = "\u{001B}[32m"
local bold = "\u{001B}[1m"
local reset = "\u{001B}[0m"
local checkmark = "✓"
local cross = "✗"

local M = {}

M.TEST = "test"
M.WRITE = "write"

M.runPart = function(args)
	local input_file = create_input_path(args.input)
	local input = util.readFileAndTrim(input_file)

	local result = args.solve(input)
	result = util.trim(tostring(result))

	if args.print then
		print("Result for input " .. args.input .. " part " .. args.part .. ":")
		print(result)
	end

	if args.output == M.TEST then
		local output_file = create_output_path(args.input, args.part)
		local expected = util.readFileAndTrim(output_file)
		if result == expected then
			print(
				green
					.. bold
					.. green
					.. checkmark
					.. " Actual output matches expected output for data '"
					.. args.input
					.. "' part "
					.. args.part
					.. "."
					.. reset
			)
		else
			print(
				green
					.. bold
					.. red
					.. cross
					.. " Actual output did not match expected output for data '"
					.. args.input
					.. "' part "
					.. args.part
					.. "."
					.. reset
			)
		end

		print("Expected:")
		print(expected)
		print("Got:")
		print(result)
	end
end

return M
