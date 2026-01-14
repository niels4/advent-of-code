local util = require("lib.util")

local M = {}

local data_dir = "../../data/"
local input_dir = data_dir .. "/input/"

M.runPart = function(args)
	print("Running part for day " .. util.dump(args))
	local input_file = input_dir .. args.input .. ".input"
	local input = util.trim(util.readFile(input_file))
	local result = args.solve(input)
	if args.print then
		print("Result for input " .. args.input .. " part " .. args.part .. ":")
		print(result)
	end
end

return M
