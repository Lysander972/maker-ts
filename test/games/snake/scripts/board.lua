--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____makerStack = require("__maker_stack").RuntimeStack
____makerStack.register("board.lua", {[11] = "src/board.ts:1:1", [12] = "src/board.ts:1:10", [15] = "src/board.ts:10:1", [16] = "src/board.ts:10:14", [17] = "src/board.ts:10:1", [18] = "src/board.ts:17:22", [19] = "src/board.ts:17:22", [20] = "src/board.ts:17:22", [22] = "src/board.ts:17:53", [23] = "src/board.ts:17:53", [25] = "src/board.ts:11:3", [26] = "src/board.ts:12:3", [27] = "src/board.ts:13:3", [28] = "src/board.ts:14:3", [29] = "src/board.ts:18:5", [30] = "src/board.ts:19:5", [31] = "src/board.ts:17:3", [32] = "src/board.ts:21:3", [33] = "src/board.ts:22:5", [34] = "src/board.ts:21:3", [35] = "src/board.ts:24:3", [36] = "src/board.ts:25:9", [37] = "src/board.ts:25:26", [39] = "src/board.ts:26:5", [40] = "src/board.ts:24:3", [41] = "src/board.ts:28:3", [42] = "src/board.ts:29:9", [43] = "src/board.ts:29:26", [45] = "src/board.ts:28:3", [46] = "src/board.ts:31:3", [47] = "src/board.ts:32:5", [48] = "src/board.ts:31:3", [49] = "src/board.ts:34:3", [50] = "src/board.ts:35:9", [53] = "src/board.ts:36:5", [54] = "src/board.ts:37:5", [55] = "src/board.ts:34:3", [56] = "src/board.ts:39:3", [58] = "src/board.ts:40:11", [60] = "src/board.ts:41:14", [61] = "src/board.ts:41:29", [62] = "src/board.ts:41:51", [63] = "src/board.ts:41:74", [65] = "src/board.ts:41:38", [68] = "src/board.ts:42:9", [69] = "src/board.ts:43:7", [70] = "src/board.ts:44:7", [73] = "src/board.ts:46:13", [74] = "src/board.ts:47:7", [75] = "src/board.ts:48:9", [76] = "src/board.ts:47:48", [78] = "src/board.ts:39:3", [79] = "src/board.ts:52:3", [80] = "src/board.ts:53:10", [83] = "src/board.ts:54:5", [84] = "src/board.ts:55:11", [85] = "src/board.ts:56:11", [86] = "src/board.ts:57:11", [87] = "src/board.ts:58:9", [88] = "src/board.ts:58:17", [89] = "src/board.ts:58:49", [90] = "src/board.ts:58:17", [91] = "src/board.ts:59:7", [92] = "src/board.ts:60:7", [95] = "src/board.ts:63:5", [96] = "src/board.ts:64:9", [97] = "src/board.ts:64:28", [99] = "src/board.ts:65:10", [101] = "src/board.ts:52:3", [102] = "src/board.ts:67:3", [103] = "src/board.ts:68:9", [104] = "src/board.ts:68:29", [106] = "src/board.ts:69:9", [107] = "src/board.ts:69:32", [109] = "src/board.ts:70:9", [110] = "src/board.ts:70:26", [112] = "src/board.ts:71:5", [113] = "src/board.ts:67:3"})
return ____makerStack.run(function()
local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local __TS__ArraySlice = ____lualib.__TS__ArraySlice
local __TS__ArrayUnshift = ____lualib.__TS__ArrayUnshift
local ____exports = {}
local ____static_2Doop_2Dfor_2Daot = require("__maker_static-oop-for-aot")
local Option = ____static_2Doop_2Dfor_2Daot.Option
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
    self.heading = 1
    self.next = 1
    self.active = false
    self["end"] = ""
    self.body = body
    self.food = food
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
        Option:fromUndefined(free[slot + 1]):tapSome(function(____, cell)
            self.food = cell
        end)
    end
end
function Board.prototype.tick(self)
    if not self.active then
        return
    end
    self.heading = self.next
    local head = self.body[1]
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
end)
