--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
-- Lua Library inline imports
local function __TS__Class(_self --[[self -> _self]])
    local c = {prototype = {}}
    c.prototype.__index = c.prototype
    c.prototype.constructor = c
    return c
end

local function __TS__ArrayMap(self, callbackfn, thisArg)
    local result = {}
    for i = 1, #self do
        result[i] = callbackfn(thisArg, self[i], i - 1, self)
    end
    return result
end

local function __TS__ArrayEvery(self, callbackfn, thisArg)
    for i = 1, #self do
        if not callbackfn(thisArg, self[i], i - 1, self) then
            return false
        end
    end
    return true
end

local function __TS__ArrayForEach(self, callbackFn, thisArg)
    for i = 1, #self do
        callbackFn(thisArg, self[i], i - 1, self)
    end
end

local function __TS__ArraySlice(self, first, last)
    local len = #self
    first = first or 0
    if first < 0 then
        first = len + first
        if first < 0 then
            first = 0
        end
    else
        if first > len then
            first = len
        end
    end
    last = last or len
    if last < 0 then
        last = len + last
        if last < 0 then
            last = 0
        end
    else
        if last > len then
            last = len
        end
    end
    local out = {}
    first = first + 1
    last = last + 1
    local n = 1
    while first < last do
        out[n] = self[first]
        first = first + 1
        n = n + 1
    end
    return out
end

local function __TS__ArrayIncludes(self, searchElement, fromIndex)
    if fromIndex == nil then
        fromIndex = 0
    end
    local len = #self
    local k = fromIndex
    if fromIndex < 0 then
        k = len + fromIndex
    end
    if k < 0 then
        k = 0
    end
    local searchingForNaN = searchElement ~= searchElement
    for i = k + 1, len do
        local element = self[i]
        if element == searchElement or searchingForNaN and element ~= element then
            return true
        end
    end
    return false
end

local function __TS__CountVarargs(...)
    return select("#", ...)
end

local function __TS__ArraySplice(self, ...)
    local args = {...}
    local len = #self
    local actualArgumentCount = __TS__CountVarargs(...)
    local start = args[1]
    local deleteCount = args[2]
    if start < 0 then
        start = len + start
        if start < 0 then
            start = 0
        end
    elseif start > len then
        start = len
    end
    local itemCount = actualArgumentCount - 2
    if itemCount < 0 then
        itemCount = 0
    end
    local actualDeleteCount
    if actualArgumentCount == 0 then
        actualDeleteCount = 0
    elseif actualArgumentCount == 1 then
        actualDeleteCount = len - start
    else
        actualDeleteCount = deleteCount or 0
        if actualDeleteCount < 0 then
            actualDeleteCount = 0
        end
        if actualDeleteCount > len - start then
            actualDeleteCount = len - start
        end
    end
    ---@cast actualDeleteCount integer
    local out = {}
    for k = 1, actualDeleteCount do
        local from = start + k
        if self[from] ~= nil then
            out[k] = self[from]
        end
    end
    if itemCount < actualDeleteCount then
        for k = start + 1, len - actualDeleteCount do
            local from = k + actualDeleteCount
            local to = k + itemCount
            if self[from] then
                self[to] = self[from]
            else
                self[to] = nil
            end
        end
        for k = len - actualDeleteCount + itemCount + 1, len do
            self[k] = nil
        end
    elseif itemCount > actualDeleteCount then
        for k = len - actualDeleteCount, start + 1, -1 do
            local from = k + actualDeleteCount
            local to = k + itemCount
            if self[from] then
                self[to] = self[from]
            else
                self[to] = nil
            end
        end
    end
    local j = start + 1
    for i = 3, actualArgumentCount do
        self[j] = args[i]
        j = j + 1
    end
    for k = #self, len - actualDeleteCount + itemCount + 1, -1 do
        self[k] = nil
    end
    return out
end

local function __TS__ArrayUnshift(self, ...)
    local items = {...}
    local numItemsToInsert = #items
    if numItemsToInsert == 0 then
        return #self
    end
    for i = #self, 1, -1 do
        self[i + numItemsToInsert] = self[i]
    end
    for i = 1, numItemsToInsert do
        self[i] = items[i]
    end
    return #self
end

local function __TS__ArrayIsArray(value)
    return type(value) == "table" and (value[1] ~= nil or next(value) == nil)
end

local function __TS__ArrayFlat(self, depth)
    if depth == nil then
        depth = 1
    end
    local result = {}
    local len = 0
    for i = 1, #self do
        local value = self[i]
        if depth > 0 and __TS__ArrayIsArray(value) then
            local toAdd
            if depth == 1 then
                toAdd = value
            else
                toAdd = __TS__ArrayFlat(value, depth - 1)
            end
            for j = 1, #toAdd do
                local val = toAdd[j]
                len = len + 1
                result[len] = val
            end
        else
            len = len + 1
            result[len] = value
        end
    end
    return result
end

local function __TS__Number(value)
    local valueType = type(value)
    if valueType == "number" then
        return value
    elseif valueType == "string" then
        local numberValue = tonumber(value)
        if numberValue then
            return numberValue
        end
        if value == "Infinity" then
            return math.huge
        end
        if value == "-Infinity" then
            return -math.huge
        end
        local stringWithoutSpaces = string.gsub(value, "%s", "")
        if stringWithoutSpaces == "" then
            return 0
        end
        return 0 / 0
    elseif valueType == "boolean" then
        return value and 1 or 0
    else
        return 0 / 0
    end
end
-- End of Lua Library inline imports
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
function Board.prototype.stats(self)
    return "消行  " .. tostring(self.lines)
end
function Board.prototype.message(self)
    if self.over then
        return "堆到顶了，点重开再试"
    end
    return self.active and "按住拖动 · 轻点旋转" or "横拖平移 · 下拖加速"
end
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
