local su = require("lib.string-util")

local trim = su.trim

local COPY_BIN = "pbcopy"

local M = {}

---@param value any The value to dump
---@param opts? { indent?: string, max_depth?: int, newline?: boolean }
---@param depth? int Current recursion depth
---@param seen? table Tracks already visited tables to detect cycles
---@return string
local function dump(value, opts, depth, seen)
	if not opts then
		opts = {}
	end

	seen = seen or {}
	if depth == nil then
		depth = 0
	end

	local indent = opts.indent or "  "
	local max_depth = opts.max_depth or 10
	local newline = opts.newline ~= false

	local function pad(n)
		return string.rep(indent, n)
	end

	local t = type(value)

	if t ~= "table" then
		return tostring(value)
	end

	if seen[value] then
		return "<cycle>"
	end

	if depth >= max_depth then
		return "<max depth>"
	end

	seen[value] = true

	local parts = {}
	for k, v in pairs(value) do
		local key
		if type(k) == "string" and k:match("^%a[%w_]*$") then
			key = k
		else
			key = "[" .. dump(k, opts, depth + 1, seen) .. "]"
		end

		local val = dump(v, opts, depth + 1, seen)
		table.insert(parts, pad(depth + 1) .. key .. " = " .. val)
	end

	if #parts == 0 then
		return "{}"
	end

	local sep = newline and ",\n" or ", "
	local open = "{\n"
	local close = "\n" .. pad(depth) .. "}"

	return open .. table.concat(parts, sep) .. close
end

M.dump = dump

---@param path string
---@param content string
local function write_file(path, content)
	local f = assert(io.open(path, "w"))
	f:write(content)
	f:close()
end

M.write_file = write_file

---@param path string
---@return string
local function read_file(path)
	local f = assert(io.open(path, "r"))
	local content = f:read("*all")
	f:close()
	return content
end

M.read_file = read_file

---@param path string
---@return string
local function read_file_and_trim(path)
	local content = read_file(path)
	return trim(content)
end

M.read_file_and_trim = read_file_and_trim

---@param str string
local function copy_string(str)
	local pipe = io.popen(COPY_BIN, "w")
	if not pipe then
		error("Failed to run " .. COPY_BIN)
	end

	pipe:write(str)
	local ok, _, code = pipe:close()

	if ok then
		print("<Result copied to clipboard>")
	else
		error("Error copying result to clipboard (exit code " .. tostring(code) .. ")")
	end
end

M.copy_string = copy_string

-- Generic function combination
---@generic T
---@param item? T
---@param default_val T
---@return T
function default(item, default_val)
	return item and item or default_val
end

M.default = default

return M
