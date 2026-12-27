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
---@return number
function Board.prototype.value(self, i)
    return __TS__Number(self.tiles[i + 1])
end
---@return string
function Board.prototype.stats(self)
    return "得分  " .. tostring(self.score)
end
---@return string
function Board.prototype.message(self)
    return self["end"] == "" and "滑动或用方向键合并数字" or self["end"]
end
---@return boolean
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
---@return boolean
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
---@return string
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
    return tostring(colors[rank + 1])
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
