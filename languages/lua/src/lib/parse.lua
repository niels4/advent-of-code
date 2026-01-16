local M = {}

---@param str string
---@return integer
local function int(str)
	local contains_non_digit = str:gmatch("%D")
	if contains_non_digit() then
		error("Could not parse integer from string '" .. str .. "'")
	end

	return tonumber(str, 10)
end

M.int = int

return M
