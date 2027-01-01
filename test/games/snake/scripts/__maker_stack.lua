--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local WeakSet = ____lualib.WeakSet
local __TS__New = ____lualib.__TS__New
local ____exports = {}
---
-- @noSelf
-- @need implementation: impl-lua-stack
____exports.RuntimeStack = __TS__Class()
local RuntimeStack = ____exports.RuntimeStack
RuntimeStack.name = "RuntimeStack"
-- TS this -> _self
function RuntimeStack.prototype.____constructor(_self)
end
function RuntimeStack.register(key, map)
    RuntimeStack.maps[key] = map
    RuntimeStack.maps[_G.string.gsub(
        _G.string.sub(key, 1, -5),
        "/",
        "."
    )] = map
end
function RuntimeStack.capture(reason)
    local ok, message = _G.pcall(_G.tostring, reason)
    ---@type string[]
    local frames = {ok and message or "Lua error", "TypeScript stack:"}
    do
        local level = 2
        while true do
            do
                local frame = _G.debug.getinfo(level, "Sl")
                if _G.type(frame) ~= "table" then
                    break
                end
                local source = _G.string.gsub(
                    _G.rawget(frame, "source"),
                    "^@",
                    ""
                )
                local path = _G.string.gsub(source, "\\", "/")
                local relative = _G.string.gsub(path, "^.*/scripts/", "")
                local key = _G.string.gsub(relative, "^scripts/", "")
                if not (RuntimeStack.maps[key] ~= nil) then
                    goto __continue6
                end
                local map = RuntimeStack.maps[key]
                ---@type number
                local line = _G.rawget(frame, "currentline")
                if map[line] ~= nil then
                    frames[#frames + 1] = "  at " .. map[line]
                end
            end
            ::__continue6::
            level = level + 1
        end
    end
    return _G.table.concat(frames, "\n")
end
function RuntimeStack.values(...)
    return ...
end
function RuntimeStack.run(callback, ...)
    local thread = _G.coroutine.running()
    if RuntimeStack.active:has(thread) then
        return callback(...)
    end
    RuntimeStack.active:add(thread)
    local result = _G.table.pack(_G.xpcall(callback, RuntimeStack.capture, ...))
    RuntimeStack.active:delete(thread)
    if not _G.rawget(result, 1) then
        _G.error(
            _G.rawget(result, 2),
            0
        )
    end
    return _G.table.unpack(result, 2, result.n)
end
function RuntimeStack.guard(callback)
    if _G.type(callback) ~= "function" then
        return callback
    end
    if RuntimeStack.wrapped[callback] ~= nil then
        return RuntimeStack.wrapped[callback]
    end
    ---@overload fun(self: nil, arg1: table)
    local function enter(...)
        return RuntimeStack.run(callback, ...)
    end
    RuntimeStack.wrapped[callback] = enter
    RuntimeStack.wrapped[enter] = enter
    return enter
end
function RuntimeStack.handlers(input, ...)
    local names = {...}
    local result = {}
    for key, value in pairs(input) do
        result[key] = value
    end
    for ____, name in ipairs(names) do
        if input[name] ~= nil then
            result[name] = RuntimeStack.guard(input[name])
        end
    end
    return result
end
RuntimeStack.maps = {}
RuntimeStack.active = __TS__New(WeakSet)
RuntimeStack.wrapped = _G.setmetatable({}, {__mode = "k"})
return ____exports
