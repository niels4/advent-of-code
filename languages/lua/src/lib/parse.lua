local M = {}

---@param str? string
---@return integer
local function int(str)
	if str == nil then
		error("Could not parse integer from string '" .. str .. "'")
	end

	local value = tonumber(str, 10)
	local contains_non_digit = str:match("%D")

	if value == nil or contains_non_digit then
		error("Could not parse integer from string '" .. str .. "'")
	end

	return value
end

M.int = int

return M
