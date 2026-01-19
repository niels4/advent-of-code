local M = {}

---@param nums number[]
---@return number
local function sum(nums)
	local result = 0.0

	for _, value in ipairs(nums) do
		result = result + value
	end

	return result
end

M.sum = sum

---@param list any[]
---@param func function (any) -> any
---@return any[]
local function map(list, func)
	local result = {}

	for _, value in ipairs(list) do
		table.insert(result, func(value))
	end

	return result
end

M.map = map

return M
