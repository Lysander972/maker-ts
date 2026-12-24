--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
-- Lua Library inline imports
local function __TS__Class(_self --[[self -> _self]])
    local c = {prototype = {}}
    c.prototype.__index = c.prototype
    c.prototype.constructor = c
    return c
end

local function __TS__ArrayIncludes(self, searchElement, fromIndex)
    if fromIndex == nil then
        fromIndex = 0
    end
    local len = #self
    local k = fromIndex
    if fromIndex < 0 then
        k = len + fromIndex
    end
    if k < 0 then
        k = 0
    end
    local searchingForNaN = searchElement ~= searchElement
    for i = k + 1, len do
        local element = self[i]
        if element == searchElement or searchingForNaN and element ~= element then
            return true
        end
    end
    return false
end

local function __TS__Number(value)
    local valueType = type(value)
    if valueType == "number" then
        return value
    elseif valueType == "string" then
        local numberValue = tonumber(value)
        if numberValue then
            return numberValue
        end
        if value == "Infinity" then
            return math.huge
        end
        if value == "-Infinity" then
            return -math.huge
        end
        local stringWithoutSpaces = string.gsub(value, "%s", "")
        if stringWithoutSpaces == "" then
            return 0
        end
        return 0 / 0
    elseif valueType == "boolean" then
        return value and 1 or 0
    else
        return 0 / 0
    end
end

local function __TS__ArraySlice(self, first, last)
    local len = #self
    first = first or 0
    if first < 0 then
        first = len + first
        if first < 0 then
            first = 0
        end
    else
        if first > len then
            first = len
        end
    end
    last = last or len
    if last < 0 then
        last = len + last
        if last < 0 then
            last = 0
        end
    else
        if last > len then
            last = len
        end
    end
    local out = {}
    first = first + 1
    last = last + 1
    local n = 1
    while first < last do
        out[n] = self[first]
        first = first + 1
        n = n + 1
    end
    return out
end

local function __TS__ArrayUnshift(self, ...)
    local items = {...}
    local numItemsToInsert = #items
    if numItemsToInsert == 0 then
        return #self
    end
    for i = #self, 1, -1 do
        self[i + numItemsToInsert] = self[i]
    end
    for i = 1, numItemsToInsert do
        self[i] = items[i]
    end
    return #self
end
-- End of Lua Library inline imports
local ____exports = {}
---
-- @need implementation: impl-ts-game-cases
____exports.Board = __TS__Class()
local Board = ____exports.Board
Board.name = "Board"
function Board.prototype.____constructor(self, body, food)
    if body == nil then
        body = {76, 75, 74, 73}
    end
    if food == nil then
        food = 79
    end
    self.body = body
    self.food = food
    self.heading = 1
    self.next = 1
    self.active = false
    self["end"] = ""
end
function Board.prototype.stats(self)
    return "长度  " .. tostring(#self.body)
end
function Board.prototype.message(self)
    if self["end"] ~= "" then
        return self["end"]
    end
    return self.active and "吃红果，避开墙和蛇身" or "滑动或用方向键转向"
end
function Board.prototype.toggle(self)
    if self["end"] == "" then
        self.active = not self.active
    end
end
function Board.prototype.playing(self)
    return self.active
end
function Board.prototype.turn(self, delta)
    if self["end"] ~= "" or delta == -self.heading then
        return
    end
    self.next = delta
    self.active = true
end
function Board.prototype.feed(self)
    ---@type number[]
    local free = {}
    do
        local i = 0
        while i < 144 do
            if not __TS__ArrayIncludes(self.body, i) then
                free[#free + 1] = i
            end
            i = i + 1
        end
    end
    if #free == 0 then
        self["end"] = "填满全场，挑战成功！"
        self.active = false
    else
        ---@type number
        local slot = math.floor(math.random() * #free)
        self.food = __TS__Number(free[slot + 1])
    end
end
function Board.prototype.tick(self)
    if not self.active then
        return
    end
    self.heading = self.next
    ---@type number
    local head = __TS__Number(self.body[1])
    local pos = head + self.heading
    local wall = pos < 0 or pos >= 144 or math.abs(pos % 12 - head % 12) > 1
    if wall or __TS__ArrayIncludes(
        __TS__ArraySlice(self.body, 0, -1),
        pos
    ) then
        self["end"] = "撞到了！点重开再试"
        self.active = false
        return
    end
    __TS__ArrayUnshift(self.body, pos)
    if pos == self.food then
        self:feed()
    else
        table.remove(self.body)
    end
end
function Board.prototype.color(self, i)
    if i == self.body[1] then
        return "#e5fa85"
    end
    if __TS__ArrayIncludes(self.body, i) then
        return "#64dfad"
    end
    if i == self.food then
        return "#ff735d"
    end
    return "#204b46"
end
return ____exports
