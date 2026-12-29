--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__StringCharAt = ____lualib.__TS__StringCharAt
local __TS__Number = ____lualib.__TS__Number
local __TS__ArrayFilter = ____lualib.__TS__ArrayFilter
local __TS__New = ____lualib.__TS__New
local __TS__Decorate = ____lualib.__TS__Decorate
local __TS__InstanceOf = ____lualib.__TS__InstanceOf
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local ____exports = {}
local ____boxed = require("__maker_boxed")
local Option = ____boxed.Option
local ____checked_2Dexceptions = require("__maker_checked-exceptions")
local CheckedException = ____checked_2Dexceptions.CheckedException
local throws = ____checked_2Dexceptions.throws
local DigitConflict = __TS__Class()
DigitConflict.name = "DigitConflict"
__TS__ClassExtends(DigitConflict, CheckedException)
function DigitConflict.prototype.____constructor(self, digit)
    CheckedException.prototype.____constructor(self)
    self.digit = digit
end
---@return string
function DigitConflict.prototype.hint(self)
    return "行、列或宫内已有 " .. tostring(self.digit)
end
---
-- @need implementation: impl-ts-game-cases
-- @need implementation: impl-game-install
-- @need implementation: GAME_SUDOKU_IMPL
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
            local ____self_digits_1 = self.digits
            ____self_digits_1[#____self_digits_1 + 1] = __TS__Number(__TS__StringCharAt(self.puzzle, i))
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
Board.prototype.validate = __TS__Decorate(
    Board,
    function(self, n)
        do
            local i = 0
            while i < 81 do
                if i ~= self.selected and self:peer(i) and self:value(i) == n then
                    error(
                        __TS__New(DigitConflict, n),
                        0
                    )
                end
                i = i + 1
            end
        end
    end,
    {throws(nil, DigitConflict)},
    {kind = "method", name = "validate", private = true, static = false}
)
function Board.prototype.enter(self, n)
    if self.done or self:fixed(self.selected) then
        return
    end
    local digit = Option:fromPredicate(
        n,
        function(____, value) return value ~= 0 end
    )
    do
        local function ____catch(____error)
            if __TS__InstanceOf(____error, DigitConflict) then
                self.note = ____error:hint()
                return true
            else
                error(____error, 0)
            end
        end
        ---@type boolean, boolean|string|never|nil
        local ____try, ____hasReturned, ____returnValue = pcall(function()
            if digit:isSome() then
                self:validate(digit.value)
            end
        end)
        if not ____try then
            ____hasReturned, ____returnValue = ____catch(____hasReturned)
        end
        if ____hasReturned then
            return ____returnValue
        end
    end
    self.digits[self.selected + 1] = digit:getOr(0)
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
