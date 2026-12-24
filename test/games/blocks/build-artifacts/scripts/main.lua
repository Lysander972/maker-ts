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
local KEY_X = _G.KEY_X
---
-- @need implementation: GAME_BLOCKS_IMPL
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
    local pointer = -1
    ---@type number
    local lastX = 0
    ---@type number
    local lastY = 0
    local dragged = false
    ---@overload fun(self: nil)
    local function stop()
        pointer = -1
    end
    ---@overload fun(arg0: table, arg1: table)
    local function down(event)
        if not board:playing() or pointer ~= -1 or event.button ~= 0 then
            return
        end
        pointer = event.pointerId
        lastX = event.x
        lastY = event.y
        dragged = false
    end
    ---@overload fun(arg0: table, arg1: table)
    local function cancel(event)
        if pointer == event.pointerId then
            stop(nil)
        end
    end
    ---@overload fun(arg0: table, arg1: table)
    local function move(event)
        if pointer ~= event.pointerId then
            return
        end
        if event.buttons ~= 1 then
            stop(nil)
            return
        end
        local dx = event.x - lastX
        local dy = event.y - lastY
        if math.abs(dx) > pitch / 4 or math.abs(dy) > pitch / 4 then
            dragged = true
        end
        ---@type number
        local horizontal = math.floor(math.abs(dx) / pitch)
        local direction = dx < 0 and -1 or 1
        ---@type number
        local vertical = math.floor(dy / pitch)
        do
            local i = 0
            while i < horizontal do
                board:slide(direction)
                i = i + 1
            end
        end
        lastX = lastX + direction * horizontal * pitch
        if dy < 0 then
            lastY = event.y
        end
        do
            local i = 0
            while i < vertical do
                board:tick()
                lastY = lastY + pitch
                i = i + 1
            end
        end
        if horizontal > 0 or vertical > 0 then
            paint(nil)
        end
    end
    ---@overload fun(arg0: table, arg1: table)
    local function up(event)
        if pointer ~= event.pointerId then
            return
        end
        stop(nil)
        if not dragged and math.abs(event.x - lastX) < pitch / 4 and math.abs(event.y - lastY) < pitch / 4 then
            board:rotate()
            paint(nil)
        end
    end
    local page = assert(UI.LoadJSON(
        Screen,
        {
            toggle = function()
                stop(nil)
                board:toggle()
                paint(nil)
            end,
            reset = function()
                stop(nil)
                board = __TS__New(Board)
                elapsed = 0
                paint(nil)
            end,
            down = down,
            move = move,
            cancel = cancel,
            up = up
        }
    ))
    local cells = {}
    ---@overload fun(self: nil)
    paint = function()
        page:Find("stats"):SetText(board:stats())
        page:Find("hint"):SetText(board:message())
        page:Find("play"):SetText(board:playing() and "暂停" or "开始")
        ---@type number[]
        local landing = board:landing()
        __TS__ArrayForEach(
            cells,
            function(____, cell, i)
                local color = board:color(i)
                local ghost = __TS__ArrayIncludes(landing, i) and color == "#1c2340"
                cell:SetBackgroundColor(ghost and "#203c54" or color)
                cell:SetStyle({borderWidth = ghost and 2 or 0, borderColor = "#69e4e4", borderAlign = "inside", borderRadius = color == "#1c2340" and 4 or 7})
            end
        )
    end
    do
        local i = 0
        while i < 96 do
            local cell = UI.Panel({position = "absolute", borderRadius = 5})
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
        local wide = viewportWidth >= viewportHeight * 1.16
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
        pitch = math.floor(math.min((maxWidth - 14) / 8, (maxHeight - 14) / 12))
        local width = pitch * 8 + 14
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
                    left = 8 + i % 8 * pitch,
                    top = 8 + math.floor(i / 8) * pitch,
                    width = pitch - 3,
                    height = pitch - 3
                })
            end
        )
    end
    UI.SetRoot(page:GetRoot())
    layout(nil)
    paint(nil)
    ---@overload fun(self: nil): boolean
    local function taps()
        if input:GetKeyPress(KEY_LEFT) or input:GetKeyPress(KEY_A) then
            board:slide(-1)
            return true
        end
        if input:GetKeyPress(KEY_RIGHT) or input:GetKeyPress(KEY_D) then
            board:slide(1)
            return true
        end
        if input:GetKeyPress(KEY_UP) or input:GetKeyPress(KEY_W) or input:GetKeyPress(KEY_X) then
            board:rotate()
            return true
        end
        if input:GetKeyPress(KEY_SPACE) then
            board:drop()
            return true
        end
        if input:GetKeyPress(KEY_P) then
            stop(nil)
            board:toggle()
            return true
        end
        if not input:GetKeyPress(KEY_R) then
            return false
        end
        stop(nil)
        board = __TS__New(Board)
        elapsed = 0
        return true
    end
    ---@overload fun(self: nil, arg1: number): boolean
    local function fall(____, dt)
        if not board:playing() then
            return false
        end
        elapsed = elapsed + dt
        local interval = (input:GetKeyDown(KEY_DOWN) or input:GetKeyDown(KEY_S)) and 0.05 or 0.55
        if elapsed < interval then
            return false
        end
        elapsed = 0
        board:tick()
        return true
    end
    SubscribeToEvent(
        "Update",
        function()
            if UI.GetWidth() ~= viewportWidth or UI.GetHeight() ~= viewportHeight then
                layout(nil)
            end
            local tapped = taps(nil)
            local dropped = fall(
                nil,
                time:GetTimeStep()
            )
            if tapped or dropped then
                paint(nil)
            end
        end
    )
    return {
        page = page,
        down = down,
        move = move,
        cancel = cancel,
        up = up,
        cells = cells,
        state = function() return board end
    }
end
function Start()
    Game:start()
end
return ____exports
