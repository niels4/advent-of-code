local util = require("lib.util")

---@alias AocPart 1|2
---@alias WriteOrTest '"write"'|'"test"'
---@alias AocSolveFunction fun(input: string): string|number

local data_dir = "../../data/"
local output_dir = data_dir .. "output/"
local input_dir = data_dir .. "input/"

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

---@diagnostic disable-next-line: lowercase-global
---@param thing any
function _G.inspect(thing)
	print(util.dump(thing))
end

local red = "\u{001B}[31m"
local green = "\u{001B}[32m"
local bold = "\u{001B}[1m"
local reset = "\u{001B}[0m"
local checkmark = "✓"
local cross = "✗"

local M = {}

---@type WriteOrTest
M.TEST = "test"
---@type WriteOrTest
M.WRITE = "write"

---@param input string
---@param part AocPart
---@param result string
local function test_output(input, part, result)
	local output_file = create_output_path(input, part)
	local expected = util.read_file_and_trim(output_file)
	if result == expected then
		print(
			green
				.. bold
				.. green
				.. checkmark
				.. " Actual output matches expected output for data '"
				.. input
				.. "' part "
				.. part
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
				.. input
				.. "' part "
				.. part
				.. "."
				.. reset
		)
	end

	print("Expected:")
	print(expected)
	print("Got:")
	print(result)
end

---@param input string
---@param part AocPart
---@param result string
local function write_output(input, part, result)
	local output_file = create_output_path(input, part)
	util.write_file(output_file, result)
end

---@class RunPartArgs
---@field input string
---@field part AocPart
---@field solve AocSolveFunction
---@field print? boolean
---@field copy? boolean
---@field output? WriteOrTest

---@param args RunPartArgs
M.runPart = function(args)
	local input_file = create_input_path(args.input)
	local input = util.read_file_and_trim(input_file)

	local result = args.solve(input)
	result = util.trim(tostring(result))

	if args.print then
		print("Result for input " .. args.input .. " part " .. args.part .. ":")
		print(result)
	end

	if args.copy then
		util.copy_string(result)
	end

	if args.output == M.WRITE then
		write_output(args.input, args.part, result)
	elseif args.output == M.TEST then
		test_output(args.input, args.part, result)
	end
end

return M
