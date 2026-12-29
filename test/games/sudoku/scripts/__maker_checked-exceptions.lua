--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local Error = ____lualib.Error
-- TS RangeError -> _RangeError
local _RangeError = ____lualib.RangeError
-- TS ReferenceError -> _ReferenceError
local _ReferenceError = ____lualib.ReferenceError
-- TS SyntaxError -> _SyntaxError
local _SyntaxError = ____lualib.SyntaxError
-- TS TypeError -> _TypeError
local _TypeError = ____lualib.TypeError
-- TS URIError -> _URIError
local _URIError = ____lualib.URIError
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local ____exports = {}
____exports.CheckedException = __TS__Class()
local CheckedException = ____exports.CheckedException
CheckedException.name = "CheckedException"
__TS__ClassExtends(CheckedException, Error)
CheckedException.prototype.____constructor = Error.prototype.____constructor
-- TS this -> _self
function ____exports.throws(_self, ...)
    -- TS this -> _self2
    return function(_self2, _method, _context)
    end
end
return ____exports
