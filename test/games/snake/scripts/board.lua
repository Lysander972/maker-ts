--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local __TS__Number = ____lualib.__TS__Number
local __TS__ArraySlice = ____lualib.__TS__ArraySlice
local __TS__ArrayUnshift = ____lualib.__TS__ArrayUnshift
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
---@return string
function Board.prototype.stats(self)
    return "长度  " .. tostring(#self.body)
end
---@return string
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
---@return boolean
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
---@return string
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
