--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____makerStack = require("__maker_stack").RuntimeStack
____makerStack.register("board.lua", {[16] = "src/board.ts:1:1", [17] = "src/board.ts:1:10", [18] = "src/board.ts:1:28", [19] = "src/board.ts:1:36", [20] = "src/board.ts:3:7", [21] = "src/board.ts:3:1", [22] = "src/board.ts:3:19", [23] = "src/board.ts:5:22", [24] = "src/board.ts:3:27", [25] = "src/board.ts:7:5", [26] = "src/board.ts:5:3", [31] = "src/board.ts:10:5", [35] = "src/board.ts:14:7", [36] = "src/board.ts:14:1", [37] = "src/board.ts:14:21", [38] = "src/board.ts:17:22", [39] = "src/board.ts:14:29", [40] = "src/board.ts:19:5", [41] = "src/board.ts:17:3", [42] = "src/board.ts:22:3", [43] = "src/board.ts:23:5", [44] = "src/board.ts:22:3", [49] = "src/board.ts:32:1", [50] = "src/board.ts:32:14", [51] = "src/board.ts:32:1", [53] = "src/board.ts:33:3", [54] = "src/board.ts:35:3", [55] = "src/board.ts:36:3", [56] = "src/board.ts:37:3", [57] = "src/board.ts:38:3", [59] = "src/board.ts:40:14", [60] = "src/board.ts:40:29", [61] = "src/board.ts:40:45", [62] = "src/board.ts:40:45", [63] = "src/board.ts:40:37", [66] = "src/board.ts:39:3", [67] = "src/board.ts:42:3", [68] = "src/board.ts:43:11", [69] = "src/board.ts:44:9", [71] = "src/board.ts:44:31", [75] = "src/board.ts:45:5", [76] = "src/board.ts:42:3", [77] = "src/board.ts:47:3", [78] = "src/board.ts:48:5", [79] = "src/board.ts:48:28", [80] = "src/board.ts:48:47", [81] = "src/board.ts:48:28", [82] = "src/board.ts:47:3", [83] = "src/board.ts:50:3", [84] = "src/board.ts:51:5", [85] = "src/board.ts:50:3", [86] = "src/board.ts:53:3", [87] = "src/board.ts:54:5", [88] = "src/board.ts:53:3", [89] = "src/board.ts:56:3", [90] = "src/board.ts:57:9", [93] = "src/board.ts:58:5", [94] = "src/board.ts:59:5", [95] = "src/board.ts:56:3", [96] = "src/board.ts:61:3", [97] = "src/board.ts:62:11", [98] = "src/board.ts:63:5", [99] = "src/board.ts:61:3", [100] = "src/board.ts:71:3", [102] = "src/board.ts:72:14", [103] = "src/board.ts:72:29", [104] = "src/board.ts:73:11", [106] = "src/board.ts:73:77", [110] = "src/board.ts:72:37", [113] = "src/board.ts:71:3", [114] = "src/board.ts:76:3", [115] = "src/board.ts:77:9", [120] = "src/board.ts:81:11", [121] = "src/board.ts:82:9", [122] = "src/board.ts:83:9", [124] = "src/board.ts:85:15", [129] = "src/board.ts:79:11", [130] = "src/board.ts:79:20", [137] = "src/board.ts:78:5", [140] = "src/board.ts:88:5", [141] = "src/board.ts:89:5", [142] = "src/board.ts:90:5", [143] = "src/board.ts:76:3", [144] = "src/board.ts:92:3", [145] = "src/board.ts:93:11", [146] = "src/board.ts:94:11", [147] = "src/board.ts:95:9", [148] = "src/board.ts:95:45", [150] = "src/board.ts:92:3", [151] = "src/board.ts:97:3", [152] = "src/board.ts:98:9", [153] = "src/board.ts:98:30", [155] = "src/board.ts:99:10", [156] = "src/board.ts:99:46", [158] = "src/board.ts:100:9", [159] = "src/board.ts:100:23", [161] = "src/board.ts:101:5", [162] = "src/board.ts:97:3"})
return ____makerStack.run(function()
local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__SetDescriptor = ____lualib.__TS__SetDescriptor
local __TS__StringCharAt = ____lualib.__TS__StringCharAt
local __TS__Number = ____lualib.__TS__Number
local __TS__New = ____lualib.__TS__New
local __TS__ArrayFilter = ____lualib.__TS__ArrayFilter
local __TS__InstanceOf = ____lualib.__TS__InstanceOf
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local ____exports = {}
local ____static_2Doop_2Dfor_2Daot = require("__maker_static-oop-for-aot")
local CheckedException = ____static_2Doop_2Dfor_2Daot.CheckedException
local Option = ____static_2Doop_2Dfor_2Daot.Option
local UncheckedException = ____static_2Doop_2Dfor_2Daot.UncheckedException
local InvalidCell = __TS__Class()
InvalidCell.name = "InvalidCell"
__TS__ClassExtends(InvalidCell, UncheckedException)
function InvalidCell.prototype.____constructor(self, index)
    UncheckedException.prototype.____constructor(self, "无效的棋盘格")
    self.index = index
end
__TS__SetDescriptor(
    InvalidCell.prototype,
    "name",
    {get = function(self)
        return ("InvalidCell(" .. tostring(self.index)) .. ")"
    end},
    true
)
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
    local digit = Option:fromUndefined(self.digits[i + 1])
    if digit:isNone() then
        error(
            __TS__New(InvalidCell, i),
            0
        )
    end
    return digit.value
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
            if n ~= 0 then
                self:validate(n)
            end
        end)
        if not ____try then
            ____hasReturned, ____returnValue = ____catch(____hasReturned)
        end
        if ____hasReturned then
            return ____returnValue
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
