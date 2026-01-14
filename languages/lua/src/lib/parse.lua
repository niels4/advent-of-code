local M = {}

--- Split a string by a literal separator
--- @param str string The string to split
--- @param sep string Separator to split on (default = "\n")
--- @return string[] List of substrings
local function split(str, sep)
	sep = sep or "\n"
	local t = {}
	local start_index = 1

	while true do
		local sep_index = str:find(sep, start_index, true) -- plain = true
		if not sep_index then
			table.insert(t, str:sub(start_index))
			break
		end
		table.insert(t, str:sub(start_index, sep_index - 1))
		start_index = sep_index + #sep
	end

	return t
end

M.split = split

return M
