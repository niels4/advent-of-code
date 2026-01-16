local M = {}

---@param num number
---@param div number
---@return boolean
local function isDivisibleBy(num, div)
	return (num % div) == 0
end

M.isDivisibleBy = isDivisibleBy

---@param num number
---@return boolean
local function isEven(num)
	return isDivisibleBy(num, 2)
end

M.isEven = isEven

---@param num number
---@return boolean
local function isOdd(num)
	return not isEven(num)
end

M.isOdd = isOdd

return M
