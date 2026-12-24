--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
-- Lua Library inline imports
local function __TS__Class(_self --[[self -> _self]])
    local c = {prototype = {}}
    c.prototype.__index = c.prototype
    c.prototype.constructor = c
    return c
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

local function __TS__ArraySetLength(self, length)
    if length < 0 or length ~= length or length == math.huge or math.floor(length) ~= length then
        error(
            "invalid array length: " .. tostring(length),
            0
        )
    end
    for i = length + 1, #self do
        self[i] = nil
    end
    return length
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

local function __TS__CloneDescriptor(____bindingPattern0)
    local value
    local writable
    local set
    local get
    local configurable
    local enumerable
    enumerable = ____bindingPattern0.enumerable
    configurable = ____bindingPattern0.configurable
    get = ____bindingPattern0.get
    set = ____bindingPattern0.set
    writable = ____bindingPattern0.writable
    value = ____bindingPattern0.value
    local descriptor = {enumerable = enumerable == true, configurable = configurable == true}
    local hasGetterOrSetter = get ~= nil or set ~= nil
    local hasValueOrWritableAttribute = writable ~= nil or value ~= nil
    if hasGetterOrSetter and hasValueOrWritableAttribute then
        error("Invalid property descriptor. Cannot both specify accessors and a value or writable attribute.", 0)
    end
    if get or set then
        descriptor.get = get
        descriptor.set = set
    else
        descriptor.value = value
        descriptor.writable = writable == true
    end
    return descriptor
end

local __TS__DescriptorGet
do
    local getmetatable = _G.getmetatable
    local ____rawget = _G.rawget
    function __TS__DescriptorGet(self, metatable, key)
        while metatable do
            local rawResult = ____rawget(metatable, key)
            if rawResult ~= nil then
                return rawResult
            end
            local descriptors = ____rawget(metatable, "_descriptors")
            if descriptors then
                local descriptor = descriptors[key]
                if descriptor ~= nil then
                    if descriptor.get then
                        return descriptor.get(self)
                    end
                    return descriptor.value
                end
            end
            metatable = getmetatable(metatable)
        end
    end
end

local __TS__DescriptorSet
do
    local getmetatable = _G.getmetatable
    local ____rawget = _G.rawget
    local rawset = _G.rawset
    function __TS__DescriptorSet(self, metatable, key, value)
        while metatable do
            local descriptors = ____rawget(metatable, "_descriptors")
            if descriptors then
                local descriptor = descriptors[key]
                if descriptor ~= nil then
                    if descriptor.set then
                        descriptor.set(self, value)
                    else
                        if descriptor.writable == false then
                            error(
                                ((("Cannot assign to read only property '" .. key) .. "' of object '") .. tostring(self)) .. "'",
                                0
                            )
                        end
                        descriptor.value = value
                    end
                    return
                end
            end
            metatable = getmetatable(metatable)
        end
        rawset(self, key, value)
    end
end

local __TS__SetDescriptor
do
    local getmetatable = _G.getmetatable
    local function descriptorIndex(self, key)
        return __TS__DescriptorGet(
            self,
            getmetatable(self),
            key
        )
    end
    local function descriptorNewIndex(self, key, value)
        return __TS__DescriptorSet(
            self,
            getmetatable(self),
            key,
            value
        )
    end
    function __TS__SetDescriptor(target, key, desc, isPrototype)
        if isPrototype == nil then
            isPrototype = false
        end
        local ____isPrototype_0
        if isPrototype then
            ____isPrototype_0 = target
        else
            ____isPrototype_0 = getmetatable(target)
        end
        local metatable = ____isPrototype_0
        if not metatable then
            metatable = {}
            setmetatable(target, metatable)
        end
        if not isPrototype and not rawget(metatable, "_isOwnDescriptorMetatable") then
            local instanceMetatable = {}
            instanceMetatable._isOwnDescriptorMetatable = true
            setmetatable(instanceMetatable, metatable)
            setmetatable(target, instanceMetatable)
            metatable = instanceMetatable
        end
        local value = rawget(target, key)
        if value ~= nil then
            rawset(target, key, nil)
        end
        if not rawget(metatable, "_descriptors") then
            metatable._descriptors = {}
        end
        metatable._descriptors[key] = __TS__CloneDescriptor(desc)
        metatable.__index = descriptorIndex
        metatable.__newindex = descriptorNewIndex
    end
end
-- End of Lua Library inline imports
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
    return __TS__Number(self.tiles[i + 1])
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
