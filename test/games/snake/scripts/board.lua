local ____makerStack = require("__maker_stack").RuntimeStack; ____makerStack.register("board.lua", {[12]="src/board.ts:4:1",[13]="src/board.ts:4:14",[14]="src/board.ts:4:1",[15]="src/board.ts:9:3",[16]="src/board.ts:10:22",[17]="src/board.ts:10:22",[19]="src/board.ts:11:13",[20]="src/board.ts:11:13",[22]="src/board.ts:10:22",[23]="src/board.ts:11:13",[24]="src/board.ts:5:3",[25]="src/board.ts:6:3",[26]="src/board.ts:7:3",[27]="src/board.ts:8:3",[28]="src/board.ts:9:3",[29]="src/board.ts:13:3",[30]="src/board.ts:14:5",[31]="src/board.ts:13:3",[32]="src/board.ts:16:3",[33]="src/board.ts:17:9",[34]="src/board.ts:17:26",[36]="src/board.ts:18:5",[37]="src/board.ts:16:3",[38]="src/board.ts:20:3",[39]="src/board.ts:21:9",[40]="src/board.ts:21:26",[42]="src/board.ts:20:3",[43]="src/board.ts:23:3",[44]="src/board.ts:24:5",[45]="src/board.ts:23:3",[46]="src/board.ts:26:3",[47]="src/board.ts:27:9",[48]="src/board.ts:27:53",[50]="src/board.ts:28:5",[51]="src/board.ts:29:5",[52]="src/board.ts:26:3",[53]="src/board.ts:31:3",[55]="src/board.ts:32:11",[57]="src/board.ts:33:14",[58]="src/board.ts:33:29",[59]="src/board.ts:33:48",[60]="src/board.ts:33:71",[62]="src/board.ts:33:38",[65]="src/board.ts:34:9",[66]="src/board.ts:35:7",[67]="src/board.ts:36:7",[70]="src/board.ts:38:13",[71]="src/board.ts:39:7",[73]="src/board.ts:31:3",[74]="src/board.ts:42:3",[75]="src/board.ts:43:10",[76]="src/board.ts:43:23",[78]="src/board.ts:44:5",[80]="src/board.ts:45:11",[81]="src/board.ts:46:11",[82]="src/board.ts:47:11",[83]="src/board.ts:48:9",[84]="src/board.ts:48:17",[85]="src/board.ts:48:49",[87]="src/board.ts:49:7",[88]="src/board.ts:50:7",[89]="src/board.ts:51:7",[91]="src/board.ts:53:5",[92]="src/board.ts:54:9",[93]="src/board.ts:54:28",[95]="src/board.ts:55:10",[97]="src/board.ts:42:3",[98]="src/board.ts:57:3",[99]="src/board.ts:58:9",[100]="src/board.ts:58:29",[102]="src/board.ts:59:9",[103]="src/board.ts:59:32",[105]="src/board.ts:60:9",[106]="src/board.ts:60:26",[108]="src/board.ts:61:5",[109]="src/board.ts:57:3"}); return ____makerStack.run(function()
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

end)
