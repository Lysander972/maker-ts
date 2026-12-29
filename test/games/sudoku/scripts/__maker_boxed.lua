--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__New = ____lualib.__TS__New
local __TS__InstanceOf = ____lualib.__TS__InstanceOf
local __TS__ObjectEntries = ____lualib.__TS__ObjectEntries
local ____exports = {}
____exports.Option = __TS__Class()
local Option = ____exports.Option
Option.name = "Option"
function Option.prototype.____constructor(self, tag, value)
    self.tag = tag
    self.value = value
end
-- TS this -> _self
function Option.Some(_self, value)
    return __TS__New(Option, "Some", value)
end
-- TS this -> _self
function Option.None(_self)
    return Option.empty
end
-- TS this -> _self
function Option.fromNullable(_self, value)
    return value == nil and Option:None() or Option:Some(value)
end
-- TS this -> _self
function Option.fromPredicate(_self, value, predicate)
    return predicate(nil, value) and Option:Some(value) or Option:None()
end
-- TS this -> _self
---@return boolean
function Option.isOption(_self, value)
    return __TS__InstanceOf(value, Option)
end
-- TS this -> _self
---@return boolean
function Option.equals(_self, a, b, equals)
    ---@type boolean
    local ____temp_0
    if a:isSome() and b:isSome() then
        ____temp_0 = equals(
            nil,
            a:get(),
            b:get()
        )
    else
        ____temp_0 = a.tag == b.tag
    end
    return ____temp_0
end
-- TS this -> _self
function Option.all(_self, items)
    local values = {}
    for ____, item in ipairs(items) do
        if item:isNone() then
            return Option:None()
        end
        values[#values + 1] = item:get()
    end
    return Option:Some(values)
end
-- TS this -> _self
function Option.allFromDict(_self, items)
    local values = {}
    for ____, ____value in ipairs(__TS__ObjectEntries(items)) do
        local key = ____value[1]
        local item = ____value[2]
        if item:isNone() then
            return Option:None()
        end
        values[key] = item:get()
    end
    return Option:Some(values)
end
-- TS this -> _self
function Option.fromJSON(_self, item)
    return item.tag == "None" and Option:None() or Option:Some(item.value)
end
---@return boolean
function Option.prototype.isSome(self)
    return self.tag == "Some"
end
---@return boolean
function Option.prototype.isNone(self)
    return self.tag == "None"
end
function Option.prototype.get(self)
    return self.value
end
function Option.prototype.getOr(self, other)
    local ____table_isSome_result_1
    if self:isSome() then
        ____table_isSome_result_1 = self:get()
    else
        ____table_isSome_result_1 = other
    end
    return ____table_isSome_result_1
end
function Option.prototype.getWithDefault(self, other)
    return self:getOr(other)
end
function Option.prototype.orElse(self, other)
    return self:isSome() and self or other
end
function Option.prototype.map(self, fn)
    return self:isSome() and Option:Some(fn(
        nil,
        self:get()
    )) or Option:None()
end
function Option.prototype.mapOr(self, other, fn)
    local ____table_isSome_result_2
    if self:isSome() then
        ____table_isSome_result_2 = fn(
            nil,
            self:get()
        )
    else
        ____table_isSome_result_2 = other
    end
    return ____table_isSome_result_2
end
function Option.prototype.flatMap(self, fn)
    return self:isSome() and fn(
        nil,
        self:get()
    ) or Option:None()
end
function Option.prototype.filter(self, fn)
    return self:isSome() and fn(
        nil,
        self:get()
    ) and self or Option:None()
end
function Option.prototype.match(self, cases)
    local ____table_isSome_result_3
    if self:isSome() then
        ____table_isSome_result_3 = cases:Some(self:get())
    else
        ____table_isSome_result_3 = cases:None()
    end
    return ____table_isSome_result_3
end
function Option.prototype.tap(self, fn)
    fn(nil, self)
    return self
end
function Option.prototype.tapSome(self, fn)
    if self:isSome() then
        fn(
            nil,
            self:get()
        )
    end
    return self
end
function Option.prototype.toUndefined(self)
    return self.value
end
function Option.prototype.toNull(self)
    local ____table_isSome_result_4
    if self:isSome() then
        ____table_isSome_result_4 = self:get()
    else
        ____table_isSome_result_4 = nil
    end
    return ____table_isSome_result_4
end
function Option.prototype.toJSON(self)
    return {__boxed_type__ = "Option", tag = self.tag, value = self.value}
end
Option.empty = __TS__New(Option, "None")
Option.P = {
    Some = function(____, value) return {tag = "Some", value = value} end,
    None = {tag = "None"}
}
Option.fromNull = Option.fromNullable
Option.fromUndefined = Option.fromNullable
return ____exports
