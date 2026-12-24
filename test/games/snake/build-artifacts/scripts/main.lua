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

local function __TS__ArraySome(self, callbackfn, thisArg)
    for i = 1, #self do
        if callbackfn(thisArg, self[i], i - 1, self) then
            return true
        end
    end
    return false
end
-- End of Lua Library inline imports
local ____exports = {}
local ____board = require("board")
local Board = ____board.Board
local Screen = "ui/screen.ui.json"
local UI = require("urhox-libs/UI")
local SubscribeToEvent = _G.SubscribeToEvent
local time = _G.time
local input = _G.input
local KEY_A = _G.KEY_A
local KEY_D = _G.KEY_D
local KEY_DOWN = _G.KEY_DOWN
local KEY_LEFT = _G.KEY_LEFT
local KEY_P = _G.KEY_P
local KEY_R = _G.KEY_R
local KEY_RIGHT = _G.KEY_RIGHT
local KEY_S = _G.KEY_S
local KEY_SPACE = _G.KEY_SPACE
local KEY_UP = _G.KEY_UP
local KEY_W = _G.KEY_W
---
-- @need implementation: GAME_SNAKE_IMPL
____exports.Game = __TS__Class()
local Game = ____exports.Game
Game.name = "Game"
-- TS this -> _self
function Game.prototype.____constructor(_self)
end
-- TS this -> _self
function Game.start(_self)
    ---@type (fun(self: nil)), number
    local paint, pitch
    UI.Init({
        theme = "default-dark",
        scale = UI.Scale.DESIGN_SHORT_SIDE(480)
    })
    local board = __TS__New(Board)
    ---@type number
    local elapsed = 0
    ---@type number
    local startX = 0
    ---@type number
    local startY = 0
    ---@overload fun(arg0: table, arg1: table)
    local function down(event)
        startX = event.x
        startY = event.y
    end
    ---@overload fun(arg0: table, arg1: table)
    local function up(event)
        local dx = event.x - startX
        local dy = event.y - startY
        if math.abs(dx) < 24 and math.abs(dy) < 24 then
            return
        end
        if math.abs(dx) > math.abs(dy) then
            board:turn(dx < 0 and -1 or 1)
        else
            board:turn(dy < 0 and -12 or 12)
        end
        paint(nil)
    end
    local page = assert(UI.LoadJSON(
        Screen,
        {
            toggle = function()
                board:toggle()
                paint(nil)
            end,
            reset = function()
                board = __TS__New(Board)
                elapsed = 0
                paint(nil)
            end,
            down = down,
            up = up
        }
    ))
    local cells = {}
    ---@overload fun(self: nil)
    paint = function()
        page:Find("stats"):SetText(board:stats())
        page:Find("hint"):SetText(board:message())
        page:Find("play"):SetText(board:playing() and "暂停" or "开始")
        __TS__ArrayForEach(
            cells,
            function(____, cell, i)
                local color = board:color(i)
                cell:SetBackgroundColor(color)
                cell:SetStyle({borderRadius = color == "#ff735d" and pitch / 2 or (color == "#204b46" and 4 or 9)})
            end
        )
    end
    do
        local i = 0
        while i < 144 do
            local cell = UI.Panel({position = "absolute", borderRadius = 6})
            cells[#cells + 1] = cell
            page:Find("grid"):AddChild(cell)
            i = i + 1
        end
    end
    ---@type number
    local viewportWidth = 0
    ---@type number
    local viewportHeight = 0
    pitch = 0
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
        local lower = 58
        local maxWidth = viewportWidth - 32 - (wide and controls + 28 or 0)
        local compact = not wide and viewportHeight < 600
        local header = compact and 70 or 106
        local maxHeight = viewportHeight - 32 - (wide and 0 or header + 12 + lower)
        pitch = math.floor(math.min((maxWidth - 14) / 12, (maxHeight - 14) / 12))
        local width = pitch * 12 + 14
        local height = pitch * 12 + 14
        local left = math.floor((maxWidth - width) / 2) + 16
        local top = wide and math.floor((viewportHeight - height) / 2) or 16 + header + math.floor((maxHeight - height) / 2)
        local side = wide and left + width + 28 or 16
        local space = wide and (viewportHeight - 94 - lower) / 2 or math.min(52, (maxHeight - height) / 4)
        local heading = wide and math.floor(space) - 14 or top - header - math.floor(space)
        local actions = wide and heading + 122 or top + height + 12 + math.floor(space)
        page:Find("surface"):SetStyle({left = left, top = top, width = width, height = height})
        page:Find("heading"):SetStyle({left = side, top = heading, width = controls, height = compact and 40 or 58})
        page:Find("hint"):SetStyle({left = side, top = heading + (compact and 40 or 58), width = controls, height = compact and 28 or 36})
        page:Find("actions"):SetStyle({left = side, top = actions, width = controls})
        __TS__ArrayForEach(
            cells,
            function(____, cell, i)
                cell:SetStyle({
                    left = 8 + i % 12 * pitch,
                    top = 8 + math.floor(i / 12) * pitch,
                    width = pitch - 3,
                    height = pitch - 3
                })
            end
        )
    end
    UI.SetRoot(page:GetRoot())
    layout(nil)
    paint(nil)
    local turns = {{key = KEY_LEFT, alt = KEY_A, heading = -1}, {key = KEY_RIGHT, alt = KEY_D, heading = 1}, {key = KEY_UP, alt = KEY_W, heading = -12}, {key = KEY_DOWN, alt = KEY_S, heading = 12}}
    SubscribeToEvent(
        "Update",
        function()
            if UI.GetWidth() ~= viewportWidth or UI.GetHeight() ~= viewportHeight then
                layout(nil)
            end
            local dirty = __TS__ArraySome(
                turns,
                function(____, turn)
                    if input:GetKeyPress(turn.key) or input:GetKeyPress(turn.alt) then
                        board:turn(turn.heading)
                        return true
                    end
                    return false
                end
            )
            if input:GetKeyPress(KEY_SPACE) or input:GetKeyPress(KEY_P) then
                board:toggle()
                dirty = true
            end
            if input:GetKeyPress(KEY_R) then
                board = __TS__New(Board)
                elapsed = 0
                dirty = true
            end
            if board:playing() then
                elapsed = elapsed + time:GetTimeStep()
                if elapsed >= 0.27 then
                    elapsed = 0
                    board:tick()
                    dirty = true
                end
            end
            if dirty then
                paint(nil)
            end
        end
    )
    return {
        page = page,
        down = down,
        up = up,
        cells = cells,
        state = function() return board end
    }
end
function Start()
    Game:start()
end
return ____exports
