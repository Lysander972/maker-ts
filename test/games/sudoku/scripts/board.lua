--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____makerStack = require("__maker_stack").RuntimeStack
____makerStack.register("board.lua", {[15] = "src/board.ts:1:1", [16] = "src/board.ts:1:10", [17] = "src/board.ts:1:28", [18] = "src/board.ts:3:7", [19] = "src/board.ts:3:1", [20] = "src/board.ts:3:21", [21] = "src/board.ts:6:22", [22] = "src/board.ts:3:29", [23] = "src/board.ts:8:5", [24] = "src/board.ts:6:3", [25] = "src/board.ts:11:3", [26] = "src/board.ts:12:5", [27] = "src/board.ts:11:3", [32] = "src/board.ts:21:1", [33] = "src/board.ts:21:14", [34] = "src/board.ts:21:1", [36] = "src/board.ts:22:3", [37] = "src/board.ts:24:3", [38] = "src/board.ts:25:3", [39] = "src/board.ts:26:3", [40] = "src/board.ts:27:3", [42] = "src/board.ts:29:14", [43] = "src/board.ts:29:29", [44] = "src/board.ts:29:42", [45] = "src/board.ts:29:42", [46] = "src/board.ts:29:37", [49] = "src/board.ts:28:3", [50] = "src/board.ts:31:3", [51] = "src/board.ts:32:5", [52] = "src/board.ts:31:3", [53] = "src/board.ts:34:3", [54] = "src/board.ts:35:5", [55] = "src/board.ts:35:28", [56] = "src/board.ts:35:47", [57] = "src/board.ts:35:28", [58] = "src/board.ts:34:3", [59] = "src/board.ts:37:3", [60] = "src/board.ts:38:5", [61] = "src/board.ts:37:3", [62] = "src/board.ts:40:3", [63] = "src/board.ts:41:5", [64] = "src/board.ts:40:3", [65] = "src/board.ts:43:3", [66] = "src/board.ts:44:9", [69] = "src/board.ts:45:5", [70] = "src/board.ts:46:5", [71] = "src/board.ts:43:3", [72] = "src/board.ts:48:3", [73] = "src/board.ts:49:11", [74] = "src/board.ts:50:5", [75] = "src/board.ts:48:3", [76] = "src/board.ts:58:3", [78] = "src/board.ts:59:14", [79] = "src/board.ts:59:29", [80] = "src/board.ts:60:11", [82] = "src/board.ts:60:77", [86] = "src/board.ts:59:37", [89] = "src/board.ts:58:3", [90] = "src/board.ts:63:3", [91] = "src/board.ts:64:9", [94] = "src/board.ts:65:11", [95] = "src/board.ts:65:56", [96] = "src/board.ts:65:59", [97] = "src/board.ts:65:35", [100] = "src/board.ts:69:11", [101] = "src/board.ts:70:9", [102] = "src/board.ts:71:9", [104] = "src/board.ts:73:15", [109] = "src/board.ts:67:11", [110] = "src/board.ts:67:27", [117] = "src/board.ts:66:5", [120] = "src/board.ts:76:5", [121] = "src/board.ts:77:5", [122] = "src/board.ts:78:5", [123] = "src/board.ts:63:3", [124] = "src/board.ts:80:3", [125] = "src/board.ts:81:11", [126] = "src/board.ts:82:11", [127] = "src/board.ts:83:9", [128] = "src/board.ts:83:45", [130] = "src/board.ts:80:3", [131] = "src/board.ts:85:3", [132] = "src/board.ts:86:9", [133] = "src/board.ts:86:30", [135] = "src/board.ts:87:10", [136] = "src/board.ts:87:46", [138] = "src/board.ts:88:9", [139] = "src/board.ts:88:23", [141] = "src/board.ts:89:5", [142] = "src/board.ts:85:3"})
return ____makerStack.run(function()
local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__StringCharAt = ____lualib.__TS__StringCharAt
local __TS__Number = ____lualib.__TS__Number
local __TS__ArrayFilter = ____lualib.__TS__ArrayFilter
local __TS__New = ____lualib.__TS__New
local __TS__InstanceOf = ____lualib.__TS__InstanceOf
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local ____exports = {}
local ____static_2Doop_2Dfor_2Daot = require("__maker_static-oop-for-aot")
local CheckedException = ____static_2Doop_2Dfor_2Daot.CheckedException
local Option = ____static_2Doop_2Dfor_2Daot.Option
local DigitConflict = __TS__Class()
DigitConflict.name = "DigitConflict"
__TS__ClassExtends(DigitConflict, CheckedException)
function DigitConflict.prototype.____constructor(self, digit)
    CheckedException.prototype.____constructor(self)
    self.digit = digit
end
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
            local ____self_digits_0 = self.digits
            ____self_digits_0[#____self_digits_0 + 1] = __TS__Number(__TS__StringCharAt(self.puzzle, i))
            i = i + 1
        end
    end
end
function Board.prototype.value(self, i)
    return ____makerStack.values(__TS__Number(self.digits[i + 1]))
end
function Board.prototype.stats(self)
    return "剩余  " .. tostring(#__TS__ArrayFilter(
        self.digits,
        function(____, n) return n == 0 end
    ))
end
function Board.prototype.message(self)
    return self.note
end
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
function Board.prototype.peer(self, i)
    local s = self.selected
    return i % 9 == s % 9 or math.floor(i / 9) == math.floor(s / 9) or math.floor(i / 27) == math.floor(s / 27) and math.floor(i % 9 / 3) == math.floor(s % 9 / 3)
end
function Board.prototype.validate(self, n)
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
end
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
end)
