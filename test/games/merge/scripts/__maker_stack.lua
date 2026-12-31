local stack = {}
local maps = {}
local active = setmetatable({}, {__mode = "k"})
function stack.register(key, map)
    maps[key] = map
    maps[key:sub(1, -5):gsub("/", ".")] = map
end
local function capture(reason)
    local ok, message = pcall(tostring, reason)
    local frames = {ok and message or "Lua error", "TypeScript stack:"}
    local level = 2
    while true do
        local frame = debug.getinfo(level, "Sl")
        if frame == nil then break end
        local path = frame.source:gsub("^@", ""):gsub("\\", "/")
        local key = path:match("/scripts/(.+)") or path:gsub("^scripts/", "")
        local map = maps[key]
        local location = map and map[frame.currentline]
        if location then frames[#frames + 1] = "  at " .. location end
        level = level + 1
    end
    return table.concat(frames, "\n")
end
function stack.values(...) return ... end
function stack.run(callback, ...)
    local thread = coroutine.running()
    if active[thread] then return callback(...) end
    active[thread] = true
    local result = table.pack(xpcall(callback, capture, ...))
    active[thread] = nil
    if not result[1] then error(result[2], 0) end
    return table.unpack(result, 2, result.n)
end
return stack
