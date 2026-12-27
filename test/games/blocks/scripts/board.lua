--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ArrayMap = ____lualib.__TS__ArrayMap
local __TS__ArrayEvery = ____lualib.__TS__ArrayEvery
local __TS__ArrayForEach = ____lualib.__TS__ArrayForEach
local __TS__ArraySlice = ____lualib.__TS__ArraySlice
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local __TS__ArraySplice = ____lualib.__TS__ArraySplice
local __TS__ArrayUnshift = ____lualib.__TS__ArrayUnshift
local __TS__ArrayFlat = ____lualib.__TS__ArrayFlat
local __TS__Number = ____lualib.__TS__Number
local ____exports = {}
---
-- @need implementation: impl-ts-game-cases
____exports.Board = __TS__Class()
local Board = ____exports.Board
Board.name = "Board"
function Board.prototype.____constructor(self, field)
    if field == nil then
        field = {}
    end
    self.field = field
    self.pieces = {
        {0, 1, 2},
        {0, 8, 9},
        {
            0,
            1,
            2,
            8,
            10
        },
        {
            1,
            8,
            9,
            10,
            17
        },
        {
            0,
            8,
            16,
            17,
            18
        }
    }
    self.kind = 1
    self.shape = {0, 8, 9}
    self.x = 3
    self.y = 0
    self.lines = 0
    self.active = false
    self.over = false
    if #self.field == 0 then
        do
            local i = 0
            while i < 96 do
                local ____self_field_0 = self.field
                ____self_field_0[#____self_field_0 + 1] = 0
                i = i + 1
            end
        end
    end
end
---@return string
function Board.prototype.stats(self)
    return "消行  " .. tostring(self.lines)
end
---@return string
function Board.prototype.message(self)
    if self.over then
        return "堆到顶了，点重开再试"
    end
    return self.active and "按住拖动 · 轻点旋转" or "横拖平移 · 下拖加速"
end
---@return boolean
function Board.prototype.playing(self)
    return self.active
end
function Board.prototype.toggle(self)
    if self.over then
        return
    end
    self.active = not self.active
end
function Board.prototype.positions(self)
    return __TS__ArrayMap(
        self.shape,
        function(____, p) return p + self.x + self.y * 8 end
    )
end
---@return boolean
function Board.prototype.fits(self, x, y, shape)
    return __TS__ArrayEvery(
        shape,
        function(____, p) return x + p % 8 >= 0 and x + p % 8 < 8 and self.field[p + x + y * 8 + 1] == 0 end
    )
end
function Board.prototype.landing(self)
    ---@type number
    local row = self.y
    while self:fits(self.x, row + 1, self.shape) do
        row = row + 1
    end
    return __TS__ArrayMap(
        self.shape,
        function(____, p) return p + self.x + row * 8 end
    )
end
function Board.prototype.slide(self, dx)
    if self.active and self:fits(self.x + dx, self.y, self.shape) then
        self.x = self.x + dx
    end
end
function Board.prototype.rotate(self)
    if not self.active then
        return
    end
    ---@type number
    local height = 0
    for ____, p in ipairs(self.shape) do
        height = math.max(
            height,
            math.floor(p / 8)
        )
    end
    ---@type number[]
    local rotated = __TS__ArrayMap(
        self.shape,
        function(____, p) return p % 8 * 8 + height - math.floor(p / 8) end
    )
    if self:fits(self.x, self.y, rotated) then
        self.shape = rotated
    end
end
function Board.prototype.lock(self)
    __TS__ArrayForEach(
        self:positions(),
        function(____, p)
            self.field[p + 1] = self.kind + 1
        end
    )
    do
        local r = 0
        while r < 12 do
            if not __TS__ArrayIncludes(
                __TS__ArraySlice(self.field, r * 8, r * 8 + 8),
                0
            ) then
                __TS__ArraySplice(self.field, r * 8, 8)
                __TS__ArrayUnshift(
                    self.field,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0,
                    0
                )
                self.lines = self.lines + 1
            end
            r = r + 1
        end
    end
    self.x = 3
    self.y = 0
    self.kind = math.floor(math.random() * #self.pieces)
    self.shape = __TS__ArrayFlat(__TS__ArraySlice(self.pieces, self.kind, self.kind + 1))
    self.over = not self:fits(self.x, self.y, self.shape)
    if self.over then
        self.active = false
    end
end
function Board.prototype.tick(self)
    if not self.active then
        return
    end
    if self:fits(self.x, self.y + 1, self.shape) then
        self.y = self.y + 1
    else
        self:lock()
    end
end
function Board.prototype.drop(self)
    if not self.active then
        return
    end
    while self:fits(self.x, self.y + 1, self.shape) do
        self.y = self.y + 1
    end
    self:lock()
end
---@return string
function Board.prototype.color(self, i)
    ---@type string[]
    local palette = {
        "#1c2340",
        "#f9bc68",
        "#64e1e3",
        "#f28bb4",
        "#be9aff",
        "#85dc94"
    }
    local key = __TS__ArrayIncludes(
        self:positions(),
        i
    ) and self.kind + 1 or __TS__Number(self.field[i + 1])
    return tostring(palette[key + 1])
end
return ____exports
