local M = {}

---@param nums number[]
---@return number
local function sum(nums)
	local result = 0

	for _, value in ipairs(nums) do
		result = result + value
	end

	return result
end

M.sum = sum

return M
