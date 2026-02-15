local util = require("lib.util")
local su = require("lib.string-util")

local trim = su.trim

local M = {}

---@param thing any
function _G.inspect(thing)
	print(util.dump(thing))
end

---@alias AocSolveFunction fun(input: string): string | number
---@alias AocPart 1 | 2
---@alias OutputOption 'print' | 'copy' | 'write' | 'test'
---
---@type OutputOption
M.PRINT = "print"
---@type OutputOption
M.COPY = "copy"
---@type OutputOption
M.WRITE = "write"
---@type OutputOption
M.TEST = "test"

local DATA_DIR = "../../data/"
local OUTPUT_DIR = "/output/"
local INPUT_DIR = "/input/"

---@param year string
---@param input_name string
---@return string
local function create_input_path(year, input_name)
	return DATA_DIR .. year .. INPUT_DIR .. input_name .. ".input"
end

---@param year string
---@param input_name string
---@return string
local function create_output_path(year, input_name, part)
	return DATA_DIR .. year .. OUTPUT_DIR .. input_name .. "_" .. part .. ".output"
end

---@param year string
---@param input_file string
---@return string
local function read_input(year, input_file)
	local input_file_path = create_input_path(year, input_file)
	return util.read_file_and_trim(input_file_path)
end

---@param year string
---@param input_file string
---@param part AocPart
---@param result string
local function write_output(year, input_file, part, result)
	local output_file = create_output_path(year, input_file, part)
	util.write_file(output_file, result)
end

---@param year string
---@param input_file string
---@param part AocPart
---@return string
local function read_expected_output(year, input_file, part)
	local output_file = create_output_path(year, input_file, part)
	return util.read_file_and_trim(output_file)
end

local red = "\u{001B}[31m"
local green = "\u{001B}[32m"
local bold = "\u{001B}[1m"
local reset = "\u{001B}[0m"
local checkmark = "✓"
local cross = "✗"

---@class RunPartArgs
---@field year string
---@field input string
---@field part AocPart
---@field solve AocSolveFunction
---@field output? OutputOption

---@param args RunPartArgs
M.run_part = function(args)
	local input = read_input(args.year, args.input)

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
		write_output(args.year, args.input, args.part, result)
	elseif args.output == M.TEST then
		local expected = read_expected_output(args.year, args.input, args.part)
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

local source_extension = ".lua"

local function basename(path)
	return path:match("([^/\\]+)$")
end

local function dirname(path)
	return path:match("(.+)[/\\][^/\\]+$")
end

---@param file_debug_info debuglib.DebugInfo?
---@return string, string
local function get_day_and_year(file_debug_info)
	if not file_debug_info then
		return "0", "0"
	end
	local source_file_path = file_debug_info.source:sub(2) -- remove '@' at start
	local fileName = basename(source_file_path)
	local day = fileName:sub(1, #fileName - #source_extension)
	local year = basename(dirname(source_file_path))
	return day, year
end

M.get_day_and_year = get_day_and_year

return M
