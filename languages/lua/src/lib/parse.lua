local M = {}

--- Split a string by a literal separator
--- @param str string The string to split
--- @param seperator string Separator to split, must be a non-empty string
--- @return string[] List of substrings
local function split(str, seperator)
	if not seperator or #seperator == 0 then
		error("separator must be defined and non-empty")
	end

	local result = {}
	local start_index = 1

	while true do
		local sep_index = str:find(seperator, start_index, true) -- plain = true
		if not sep_index then
			table.insert(result, str:sub(start_index))
			break
		end
		table.insert(result, str:sub(start_index, sep_index - 1))
		start_index = sep_index + #seperator
	end

	return result
end

M.split = split

return M
