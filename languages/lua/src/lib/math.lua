local M = {}

---@param num number
---@param div number
---@return boolean
local function is_divisible_by(num, div)
	return (num % div) == 0
end

M.is_divisible_by = is_divisible_by

---@param num number
---@return boolean
local function is_even(num)
	return is_divisible_by(num, 2)
end

M.is_even = is_even

---@param num number
---@return boolean
local function is_odd(num)
	return not is_even(num)
end

M.is_odd = is_odd

return M
