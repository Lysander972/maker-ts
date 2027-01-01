local ____makerStack = require("__maker_stack").RuntimeStack; ____makerStack.register("board.lua", {[10]="src/board.ts:8:1",[11]="src/board.ts:8:14",[12]="src/board.ts:8:1",[13]="src/board.ts:17:3",[14]="src/board.ts:18:22",[15]="src/board.ts:18:22",[16]="src/board.ts:18:41",[17]="src/board.ts:18:44",[18]="src/board.ts:18:47",[19]="src/board.ts:18:50",[20]="src/board.ts:18:53",[21]="src/board.ts:18:56",[22]="src/board.ts:18:59",[23]="src/board.ts:18:62",[24]="src/board.ts:18:65",[25]="src/board.ts:18:68",[26]="src/board.ts:18:71",[27]="src/board.ts:18:74",[28]="src/board.ts:18:77",[29]="src/board.ts:18:80",[30]="src/board.ts:18:83",[31]="src/board.ts:18:86",[34]="src/board.ts:18:22",[35]="src/board.ts:9:3",[36]="src/board.ts:10:3",[37]="src/board.ts:11:3",[38]="src/board.ts:15:3",[39]="src/board.ts:16:3",[40]="src/board.ts:17:3",[41]="src/board.ts:20:3",[42]="src/board.ts:21:5",[43]="src/board.ts:20:3",[44]="src/board.ts:23:3",[45]="src/board.ts:24:5",[46]="src/board.ts:23:3",[47]="src/board.ts:26:3",[48]="src/board.ts:27:5",[49]="src/board.ts:26:3",[50]="src/board.ts:29:3",[52]="src/board.ts:30:11",[54]="src/board.ts:31:14",[55]="src/board.ts:31:29",[56]="src/board.ts:32:13",[57]="src/board.ts:33:11",[58]="src/board.ts:33:34",[60]="src/board.ts:31:36",[63]="src/board.ts:35:9",[65]="src/board.ts:36:9",[67]="src/board.ts:37:14",[68]="src/board.ts:37:29",[70]="src/board.ts:38:13",[71]="src/board.ts:39:13",[73]="src/board.ts:40:11",[74]="src/board.ts:41:7",[75]="src/board.ts:41:7",[76]="src/board.ts:42:11",[77]="src/board.ts:42:24",[79]="src/board.ts:43:11",[80]="src/board.ts:44:9",[81]="src/board.ts:45:9",[82]="src/board.ts:45:9",[83]="src/board.ts:45:29",[84]="src/board.ts:45:55",[86]="src/board.ts:46:9",[87]="src/board.ts:46:9",[88]="src/board.ts:47:9",[89]="src/board.ts:48:9",[90]="src/board.ts:49:9",[92]="src/board.ts:51:7",[93]="src/board.ts:52:7",[94]="src/board.ts:37:49",[98]="src/board.ts:54:14",[99]="src/board.ts:54:33",[100]="src/board.ts:54:45",[101]="src/board.ts:54:40",[104]="src/board.ts:55:5",[105]="src/board.ts:29:3",[106]="src/board.ts:57:3",[108]="src/board.ts:58:14",[109]="src/board.ts:58:29",[110]="src/board.ts:59:13",[111]="src/board.ts:60:11",[112]="src/board.ts:60:89",[114]="src/board.ts:58:37",[117]="src/board.ts:62:5",[118]="src/board.ts:57:3",[119]="src/board.ts:64:3",[120]="src/board.ts:65:5",[121]="src/board.ts:66:5",[122]="src/board.ts:67:5",[123]="src/board.ts:68:9",[124]="src/board.ts:68:26",[127]="src/board.ts:69:11",[128]="src/board.ts:70:9",[130]="src/board.ts:71:14",[131]="src/board.ts:71:29",[132]="src/board.ts:72:13",[133]="src/board.ts:73:11",[134]="src/board.ts:73:40",[136]="src/board.ts:71:36",[139]="src/board.ts:75:9",[140]="src/board.ts:75:16",[142]="src/board.ts:76:9",[143]="src/board.ts:76:36",[144]="src/board.ts:77:15",[145]="src/board.ts:77:33",[147]="src/board.ts:64:3",[148]="src/board.ts:79:3",[150]="src/board.ts:80:11",[152]="src/board.ts:81:14",[153]="src/board.ts:81:29",[154]="src/board.ts:81:46",[155]="src/board.ts:81:67",[157]="src/board.ts:81:37",[161]="src/board.ts:82:11",[163]="src/board.ts:83:11",[164]="src/board.ts:84:5",[165]="src/board.ts:85:5",[166]="src/board.ts:79:3",[167]="src/board.ts:87:3",[169]="src/board.ts:88:11",[170]="src/board.ts:89:7",[171]="src/board.ts:90:7",[172]="src/board.ts:91:7",[173]="src/board.ts:92:7",[174]="src/board.ts:93:7",[175]="src/board.ts:94:7",[176]="src/board.ts:95:7",[177]="src/board.ts:96:7",[178]="src/board.ts:97:7",[179]="src/board.ts:98:7",[180]="src/board.ts:99:7",[181]="src/board.ts:100:7",[183]="src/board.ts:102:11",[184]="src/board.ts:103:11",[185]="src/board.ts:104:5",[186]="src/board.ts:87:3",[191]="src/board.ts:13:5"}); return ____makerStack.run(function()
--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__Number = ____lualib.__TS__Number
local __TS__ArraySetLength = ____lualib.__TS__ArraySetLength
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local __TS__SetDescriptor = ____lualib.__TS__SetDescriptor
local ____exports = {}
____exports.Board = __TS__Class()
local Board = ____exports.Board
Board.name = "Board"
function Board.prototype.____constructor(self, tiles)
    if tiles == nil then
        tiles = {
            0,
            0,
            0,
            0,
            0,
            2,
            0,
            0,
            0,
            0,
            2,
            0,
            0,
            0,
            0,
            0
        }
    end
    self.tiles = tiles
    self.motions = {}
    self.merged = {}
    self.spawnIndex = -1
    self.score = 0
    self["end"] = ""
end
function Board.prototype.value(self, i)
    return ____makerStack.values(__TS__Number(self.tiles[i + 1]))
end
function Board.prototype.stats(self)
    return "得分  " .. tostring(self.score)
end
function Board.prototype.message(self)
    return self["end"] == "" and "滑动或用方向键合并数字" or self["end"]
end
function Board.prototype.line(self, start, stride)
    ---@type number[]
    local sources = {}
    do
        local i = 0
        while i < 4 do
            local index = start + i * stride
            if self:value(index) > 0 then
                sources[#sources + 1] = index
            end
            i = i + 1
        end
    end
    local changed = false
    ---@type number
    local count = 0
    do
        local k = 0
        while k < #sources do
            ---@type number
            local from = __TS__Number(sources[k + 1])
            local to = start + count * stride
            ---@type number
            local value = self:value(from)
            local ____self_motions_0 = self.motions
            ____self_motions_0[#____self_motions_0 + 1] = {from = from, to = to}
            if from ~= to then
                changed = true
            end
            if k + 1 < #sources and self:value(__TS__Number(sources[k + 1 + 1])) == value then
                k = k + 1
                local ____self_motions_1 = self.motions
                ____self_motions_1[#____self_motions_1 + 1] = {
                    from = __TS__Number(sources[k + 1]),
                    to = to
                }
                local ____self_merged_2 = self.merged
                ____self_merged_2[#____self_merged_2 + 1] = to
                value = value * 2
                self.score = self.score + value
                changed = true
            end
            self.tiles[to + 1] = value
            count = count + 1
            k = k + 1
        end
    end
    do
        local j = count
        while j < 4 do
            self.tiles[start + j * stride + 1] = 0
            j = j + 1
        end
    end
    return changed
end
function Board.prototype.movesLeft(self)
    do
        local i = 0
        while i < 16 do
            local n = self:value(i)
            if n == 0 or i % 4 < 3 and n == self.tiles[i + 1 + 1] or n == self.tiles[i + 4 + 1] then
                return true
            end
            i = i + 1
        end
    end
    return false
end
function Board.prototype.move(self, direction)
    __TS__ArraySetLength(self.motions, 0)
    __TS__ArraySetLength(self.merged, 0)
    self.spawnIndex = -1
    if self["end"] ~= "" then
        return
    end
    ---@type number
    local step = math.abs(direction)
    local moved = false
    do
        local i = 0
        while i < 4 do
            local start = i * (5 - step) + (direction < 0 and step * 3 or 0)
            if self:line(start, direction) then
                moved = true
            end
            i = i + 1
        end
    end
    if moved then
        self:spawn()
    end
    if __TS__ArrayIncludes(self.tiles, 2048) then
        self["end"] = "合成 2048，挑战成功！"
    elseif not self:movesLeft() then
        self["end"] = "没有空位了，再来一局"
    end
end
function Board.prototype.spawn(self)
    ---@type number[]
    local empty = {}
    do
        local i = 0
        while i < 16 do
            if self:value(i) == 0 then
                empty[#empty + 1] = i
            end
            i = i + 1
        end
    end
    ---@type number
    local slot = math.floor(math.random() * #empty)
    ---@type number
    local index = __TS__Number(empty[slot + 1])
    self.spawnIndex = index
    self.tiles[index + 1] = math.random() < 0.9 and 2 or 4
end
function Board.prototype.color(self, i)
    ---@type string[]
    local colors = {
        "#514039",
        "#ffdfa1",
        "#ffc46f",
        "#ff9b60",
        "#ff7460",
        "#ed716f",
        "#df7498",
        "#c68be6",
        "#b09afd",
        "#80cdde",
        "#65dabe",
        "#fff590"
    }
    local n = self:value(i)
    local rank = n == 0 and 0 or math.floor(math.log(n) / math.log(2) + 0.5)
    return ____makerStack.values(tostring(colors[rank + 1]))
end
__TS__SetDescriptor(
    Board.prototype,
    "spawned",
    {get = function(self)
        return self.spawnIndex
    end},
    true
)
return ____exports

end)
