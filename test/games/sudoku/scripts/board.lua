--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__StringCharAt = ____lualib.__TS__StringCharAt
local __TS__Number = ____lualib.__TS__Number
local __TS__ArrayFilter = ____lualib.__TS__ArrayFilter
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local ____exports = {}
---
-- @need implementation: impl-ts-game-cases
____exports.Board = __TS__Class()
local Board = ____exports.Board
Board.name = "Board"
function Board.prototype.____constructor(self)
    self.puzzle = "530070000600195000098000060800060003400803001700020006060000280000419005000080079"
    self.digits = {}
    self.selected = 2
    self.note = "点格后点数字，或按键盘 1-9"
    self.done = false
    do
        local i = 0
        while i < 81 do
            local ____self_digits_0 = self.digits
            ____self_digits_0[#____self_digits_0 + 1] = __TS__Number(__TS__StringCharAt(self.puzzle, i))
            i = i + 1
        end
    end
end
---@return number
function Board.prototype.value(self, i)
    return __TS__Number(self.digits[i + 1])
end
---@return string
function Board.prototype.stats(self)
    return "剩余  " .. tostring(#__TS__ArrayFilter(
        self.digits,
        function(____, n) return n == 0 end
    ))
end
---@return string
function Board.prototype.message(self)
    return self.note
end
---@return boolean
function Board.prototype.fixed(self, i)
    return __TS__StringCharAt(self.puzzle, i) ~= "0"
end
function Board.prototype.select(self, i)
    if self.done then
        return
    end
    self.selected = i
    self.note = self:fixed(i) and "题目数字不可修改" or "点数字或按键填入"
end
---@return boolean
function Board.prototype.peer(self, i)
    local s = self.selected
    return i % 9 == s % 9 or math.floor(i / 9) == math.floor(s / 9) or math.floor(i / 27) == math.floor(s / 27) and math.floor(i % 9 / 3) == math.floor(s % 9 / 3)
end
function Board.prototype.enter(self, n)
    if self.done or self:fixed(self.selected) then
        return
    end
    do
        local i = 0
        while i < 81 do
            if n > 0 and i ~= self.selected and self:peer(i) and self:value(i) == n then
                self.note = "行、列或宫内已有 " .. tostring(n)
                return
            end
            i = i + 1
        end
    end
    self.digits[self.selected + 1] = n
    self.done = not __TS__ArrayIncludes(self.digits, 0)
    self.note = self.done and "全部正确，解题成功！" or "点格后点数字，或按键盘 1-9"
end
function Board.prototype.step(self, dx, dy)
    local x = self.selected % 9 + dx
    local y = math.floor(self.selected / 9) + dy
    if x >= 0 and x < 9 and y >= 0 and y < 9 then
        self:select(y * 9 + x)
    end
end
---@return string
function Board.prototype.color(self, i)
    if i == self.selected then
        return "#ffbe6b"
    end
    if not self:fixed(i) and self:value(i) > 0 then
        return "#8fe5d1"
    end
    if self:peer(i) then
        return "#c6defa"
    end
    return self:fixed(i) and "#e4edf8" or "#ffffff"
end
return ____exports
