--[[ Generated with https://github.com/TypeScriptToLua/TypeScriptToLua ]]
-- Lua Library inline imports
local function __TS__Class(_self --[[self -> _self]])
    local c = {prototype = {}}
    c.prototype.__index = c.prototype
    c.prototype.constructor = c
    return c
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
-- End of Lua Library inline imports
local ____exports = {}
local ____board = require("board")
local Board = ____board.Board
local Screen = "ui/screen.ui.json"
local UI = require("urhox-libs/UI")
local SubscribeToEvent = _G.SubscribeToEvent
local input = _G.input
local KEY_0 = _G.KEY_0
local KEY_1 = _G.KEY_1
local KEY_BACKSPACE = _G.KEY_BACKSPACE
local KEY_DELETE = _G.KEY_DELETE
local KEY_DOWN = _G.KEY_DOWN
local KEY_KP_0 = _G.KEY_KP_0
local KEY_KP_1 = _G.KEY_KP_1
local KEY_LEFT = _G.KEY_LEFT
local KEY_R = _G.KEY_R
local KEY_RIGHT = _G.KEY_RIGHT
local KEY_UP = _G.KEY_UP
---
-- @need implementation: GAME_SUDOKU_IMPL
____exports.Game = __TS__Class()
local Game = ____exports.Game
Game.name = "Game"
-- TS this -> _self
function Game.prototype.____constructor(_self)
end
-- TS this -> _self
function Game.start(_self)
    ---@type fun(self: nil)
    local paint
    UI.Init({
        theme = "default-dark",
        scale = UI.Scale.DESIGN_SHORT_SIDE(480)
    })
    local board = __TS__New(Board)
    local page = assert(UI.LoadJSON(
        Screen,
        {
            erase = function()
                board:enter(0)
                paint(nil)
            end,
            reset = function()
                board = __TS__New(Board)
                paint(nil)
            end
        }
    ))
    local cells = {}
    local digits = {}
    ---@overload fun(self: nil)
    paint = function()
        page:Find("stats"):SetText(board:stats())
        page:Find("hint"):SetText(board:message())
        __TS__ArrayForEach(
            cells,
            function(____, cell, i)
                cell:SetBackgroundColor(board:color(i))
                local value = board:value(i)
                cell:SetText(value == 0 and "" or tostring(value))
            end
        )
    end
    do
        local i = 0
        while i < 81 do
            local index = i
            local cell = UI.Button({
                position = "absolute",
                minWidth = 0,
                minHeight = 0,
                padding = 0,
                paddingHorizontal = 0,
                borderWidth = 0,
                borderRadius = 1,
                boxShadow = false,
                variant = "ghost",
                textColor = "#142f52",
                size = "xs",
                fontWeight = "bold"
            })
            cell:OnEvent(
                "click",
                function()
                    board:select(index)
                    paint(nil)
                end
            )
            cells[#cells + 1] = cell
            page:Find("grid"):AddChild(cell)
            i = i + 1
        end
    end
    do
        local n = 1
        while n <= 9 do
            local value = n
            local key = UI.Button({
                text = tostring(value),
                position = "absolute",
                minWidth = 0,
                minHeight = 0,
                paddingHorizontal = 0,
                fontWeight = "bold",
                padding = 0,
                fontSize = 21,
                borderRadius = 10,
                backgroundColor = "#2863be",
                textColor = "#ffffff"
            })
            key:OnEvent(
                "click",
                function()
                    board:enter(value)
                    paint(nil)
                end
            )
            digits[#digits + 1] = key
            page:Find("digits"):AddChild(key)
            n = n + 1
        end
    end
    ---@type number
    local viewportWidth = 0
    ---@type number
    local viewportHeight = 0
    ---@type number
    local pitch = 0
    ---@overload fun(self: nil)
    local function layout()
        viewportWidth = UI.GetWidth()
        viewportHeight = UI.GetHeight()
        local wide = viewportWidth >= viewportHeight * 1.24
        local controls = wide and math.max(
            284,
            math.min(
                340,
                math.floor(viewportWidth * 0.42)
            )
        ) or viewportWidth - 32
        local rows = (wide or viewportHeight >= 800) and 3 or 1
        local keyHeight = rows == 3 and 52 or 50
        local keypad = rows * keyHeight + (rows - 1) * 8
        local lower = keypad + 74
        local maxWidth = viewportWidth - 32 - (wide and controls + 28 or 0)
        local compact = not wide and viewportHeight < 600
        local header = compact and 70 or 106
        local maxHeight = viewportHeight - 32 - (wide and 0 or header + 12 + lower)
        pitch = math.floor(math.min((maxWidth - 20) / 9, (maxHeight - 20) / 9))
        local width = pitch * 9 + 20
        local height = pitch * 9 + 20
        local left = math.floor((maxWidth - width) / 2) + 16
        local top = wide and math.floor((viewportHeight - height) / 2) or 16 + header + math.floor((maxHeight - height) / 2)
        local side = wide and left + width + 28 or 16
        local space = wide and (viewportHeight - 94 - lower) / 2 or math.min(52, (maxHeight - height) / 4)
        local heading = wide and math.floor(space) - 14 or top - header - math.floor(space)
        local actions = wide and heading + 122 or top + height + 12 + math.floor(space)
        page:Find("surface"):SetStyle({left = left, top = top, width = width, height = height})
        page:Find("heading"):SetStyle({left = side, top = heading, width = controls, height = compact and 40 or 58})
        page:Find("hint"):SetStyle({left = side, top = heading + (compact and 40 or 58), width = controls, height = compact and 28 or 36})
        page:Find("actions"):SetStyle({left = side, top = actions + keypad + 16, width = controls})
        page:Find("digits"):SetStyle({left = side, top = actions, width = controls, height = keypad})
        local columns = 9 / rows
        local keyWidth = (controls - 8 * (columns - 1)) / columns
        __TS__ArrayForEach(
            digits,
            function(____, key, i)
                key:SetStyle({
                    left = i % columns * (keyWidth + 8),
                    top = math.floor(i / columns) * (keyHeight + 8),
                    width = keyWidth,
                    height = keyHeight
                })
            end
        )
        ---@overload fun(self: nil, arg1: number): number
        local function offset(____, i)
            return 6 + i * pitch + math.floor(i / 3) * 4
        end
        __TS__ArrayForEach(
            cells,
            function(____, cell, i)
                local style = {
                    left = offset(nil, i % 9),
                    top = offset(
                        nil,
                        math.floor(i / 9)
                    ),
                    width = pitch - 2,
                    height = pitch - 2,
                    fontSize = math.floor(pitch * 0.48)
                }
                cell:SetStyle(style)
            end
        )
    end
    UI.SetRoot(page:GetRoot())
    layout(nil)
    paint(nil)
    SubscribeToEvent(
        "Update",
        function()
            if UI.GetWidth() ~= viewportWidth or UI.GetHeight() ~= viewportHeight then
                layout(nil)
            end
            do
                local n = 1
                while n <= 9 do
                    if input:GetKeyPress(KEY_1 + (n - 1)) or input:GetKeyPress(KEY_KP_1 + (n - 1)) then
                        board:enter(n)
                        paint(nil)
                        return
                    end
                    n = n + 1
                end
            end
            if input:GetKeyPress(KEY_0) or input:GetKeyPress(KEY_KP_0) or input:GetKeyPress(KEY_BACKSPACE) or input:GetKeyPress(KEY_DELETE) then
                board:enter(0)
                paint(nil)
                return
            end
            if input:GetKeyPress(KEY_LEFT) then
                board:step(-1, 0)
            elseif input:GetKeyPress(KEY_RIGHT) then
                board:step(1, 0)
            elseif input:GetKeyPress(KEY_UP) then
                board:step(0, -1)
            elseif input:GetKeyPress(KEY_DOWN) then
                board:step(0, 1)
            elseif input:GetKeyPress(KEY_R) then
                board = __TS__New(Board)
            else
                return
            end
            paint(nil)
        end
    )
    return {
        page = page,
        cells = cells,
        digits = digits,
        state = function() return board end
    }
end
function Start()
    Game:start()
end
return ____exports
