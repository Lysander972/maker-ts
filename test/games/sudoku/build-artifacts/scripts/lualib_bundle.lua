local function __TS__Class(_self --[[self -> _self]])
    local c = {prototype = {}}
    c.prototype.__index = c.prototype
    c.prototype.constructor = c
    return c
end

local function __TS__StringPosition(position, length)
    if position ~= position then
        return 0
    end
    if position >= length then
        return length
    end
    if position <= -length then
        return -length
    end
    return position >= 0 and math.floor(position) or math.ceil(position)
end

local function __TS__StringCharAt(self, pos)
    pos = __TS__StringPosition(pos, #self)
    if pos < 0 then
        return ""
    end
    return string.sub(self, pos + 1, pos + 1)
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

local function __TS__ArrayFilter(self, callbackfn, thisArg)
    local result = {}
    local len = 0
    for i = 1, #self do
        if callbackfn(thisArg, self[i], i - 1, self) then
            len = len + 1
            result[len] = self[i]
        end
    end
    return result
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

local function __TS__New(target, ...)
    local instance = setmetatable({}, target.prototype)
    instance:____constructor(...)
    return instance
end

local function __TS__ArrayForEach(self, callbackFn, thisArg)
    for i = 1, #self do
        callbackFn(thisArg, self[i], i - 1, self)
    end
end

return {
  __TS__Class = __TS__Class,
  __TS__StringCharAt = __TS__StringCharAt,
  __TS__Number = __TS__Number,
  __TS__ArrayFilter = __TS__ArrayFilter,
  __TS__ArrayIncludes = __TS__ArrayIncludes,
  __TS__New = __TS__New,
  __TS__ArrayForEach = __TS__ArrayForEach
}
