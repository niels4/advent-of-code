local util = require("lib.util")
local su = require("lib.string-util")

local trim = su.trim

---@param thing any
function _G.inspect(thing)
	print(util.dump(thing))
end

---@alias AocPart 1 | 2
---@alias OutputOption 'print' | 'copy' | 'write' | 'test'
---@alias AocSolveFunction fun(input: string): string | number

local data_dir = "../../data/"
local output_dir = data_dir .. "output/"
local input_dir = data_dir .. "input/"

hey = "hi"

---@param input_name string
---@return string
local function create_input_path(input_name)
	return input_dir .. input_name .. ".input"
end

---@param input_name string
---@return string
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

---@type OutputOption
M.PRINT = "print"
---@type OutputOption
M.COPY = "copy"
---@type OutputOption
M.WRITE = "write"
---@type OutputOption
M.TEST = "test"

---@param input_file string
---@return string
local function read_input(input_file)
	local input_file_path = create_input_path(input_file)
	return util.read_file_and_trim(input_file_path)
end

---@param input_file string
---@param part AocPart
---@param result string
local function write_output(input_file, part, result)
	local output_file = create_output_path(input_file, part)
	util.write_file(output_file, result)
end

---@param input_file string
---@param part AocPart
---@return string
local function read_expected_output(input_file, part)
	local output_file = create_output_path(input_file, part)
	return util.read_file_and_trim(output_file)
end

---@class RunPartArgs
---@field input string
---@field part AocPart
---@field solve AocSolveFunction
---@field output? OutputOption

---@param args RunPartArgs
M.run_part = function(args)
	local input = read_input(args.input)

	local result = args.solve(input)
	if type(result) == "number" then
		result = string.format("%.16g", result)
	end
	result = trim(result)

	local run_title = "output for input '" .. args.input .. "' part " .. args.part .. ":"

	if args.output == M.PRINT then
		print("Printing " .. run_title)
		print(result)
	elseif args.output == M.COPY then
		print("Copying " .. run_title)
		print(result)
		util.copy_string(result)
	elseif args.output == M.WRITE then
		print("Writing to file " .. run_title)
		print(result)
		write_output(args.input, args.part, result)
	elseif args.output == M.TEST then
		local expected = read_expected_output(args.input, args.part)
		if result == expected then
			print(bold .. green .. checkmark .. " Expected result matches " .. run_title .. reset)
			print(result)
		else
			print(bold .. red .. cross .. " Expected result does NOT match " .. run_title .. reset)
			print("Expected:")
			print(expected)
			print("Got:")
			print(result)
		end
	end
	print()
end

return M
