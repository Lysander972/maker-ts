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
local KEY_R = _G.KEY_R
local KEY_RIGHT = _G.KEY_RIGHT
local KEY_S = _G.KEY_S
local KEY_UP = _G.KEY_UP
local KEY_W = _G.KEY_W
---
-- @need implementation: GAME_MERGE_IMPL
____exports.Game = __TS__Class()
local Game = ____exports.Game
Game.name = "Game"
-- TS this -> _self
function Game.prototype.____constructor(_self)
end
-- TS this -> _self
function Game.start(_self)
    ---@type number, (fun(self: nil)), (fun(self: nil, arg1: number))
    local pitch, paint, shiftBoard
    UI.Init({
        theme = "default-dark",
        scale = UI.Scale.DESIGN_SHORT_SIDE(480)
    })
    local board = __TS__New(Board)
    ---@type number
    local elapsed = 0
    local animating = false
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
            shiftBoard(nil, dx < 0 and 1 or -1)
        else
            shiftBoard(nil, dy < 0 and 4 or -4)
        end
    end
    local page = assert(UI.LoadJSON(
        Screen,
        {
            reset = function()
                animating = false
                board = __TS__New(Board)
                paint(nil)
            end,
            down = down,
            up = up
        }
    ))
    local cells = {}
    local slots = {}
    ---@overload fun(self: nil, arg1: number): number
    local function axis(____, n)
        return 14 + n * pitch
    end
    do
        local i = 0
        while i < 16 do
            local slot = UI.Panel({position = "absolute", backgroundColor = "#d9bda2", borderRadius = 12})
            slots[#slots + 1] = slot
            page:Find("grid"):AddChild(slot)
            i = i + 1
        end
    end
    do
        local i = 0
        while i < 16 do
            local cell = UI.Label({
                position = "absolute",
                padding = 0,
                minWidth = 0,
                minHeight = 0,
                lineHeight = 1,
                textAlign = "center",
                verticalAlign = "middle",
                fontWeight = "bold",
                fontColor = "#432819",
                borderRadius = 12
            })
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
        pitch = math.floor(math.min((maxWidth - 20) / 4, (maxHeight - 20) / 4))
        local width = pitch * 4 + 20
        local height = pitch * 4 + 20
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
            slots,
            function(____, slot, i)
                slot:SetStyle({
                    left = axis(nil, i % 4),
                    top = axis(
                        nil,
                        math.floor(i / 4)
                    ),
                    width = pitch - 8,
                    height = pitch - 8
                })
            end
        )
    end
    ---@overload fun(self: nil)
    paint = function()
        page:Find("stats"):SetText(board:stats())
        page:Find("hint"):SetText(board:message())
        __TS__ArrayForEach(
            cells,
            function(____, cell, i)
                local value = board:value(i)
                cell:SetVisible(value > 0)
                cell:SetText(value == 0 and "" or tostring(value))
                if value == 0 then
                    return
                end
                local style = {
                    left = axis(nil, i % 4),
                    top = axis(
                        nil,
                        math.floor(i / 4)
                    ),
                    width = pitch - 8,
                    height = pitch - 8,
                    fontSize = math.floor((pitch - 8) * (value >= 1000 and 0.26 or (value >= 100 and 0.34 or 0.44))),
                    scale = 1
                }
                cell:SetStyle(style)
                cell:SetBackgroundColor(board:color(i))
            end
        )
    end
    ---@overload fun(self: nil, arg1: number)
    shiftBoard = function(____, dir)
        if animating then
            paint(nil)
        end
        board:move(dir)
        elapsed = 0
        animating = board.spawned >= 0
        if not animating then
            paint(nil)
        end
    end
    local slide = 0.14
    local settle = 0.13
    ---@overload fun(self: nil, arg1: number)
    local function animate(____, dt)
        local previous = elapsed
        elapsed = elapsed + dt
        if elapsed < slide then
            local ratio = 1 - (1 - elapsed / slide) ^ 3
            __TS__ArrayForEach(
                board.motions,
                function(____, ____bindingPattern0)
                    ---@type number
                    local to
                    ---@type number
                    local from
                    from = ____bindingPattern0.from
                    to = ____bindingPattern0.to
                    if from == to then
                        return
                    end
                    local x = from % 4 + (to % 4 - from % 4) * ratio
                    local y = math.floor(from / 4) + (math.floor(to / 4) - math.floor(from / 4)) * ratio
                    __TS__ArrayForEach(
                        cells,
                        function(____, cell, i)
                            if i == from then
                                cell:SetStyle({
                                    left = axis(nil, x),
                                    top = axis(nil, y)
                                })
                            end
                        end
                    )
                end
            )
            return
        end
        if previous < slide then
            paint(nil)
        end
        ---@type number
        local t = math.min(1, (elapsed - slide) / settle)
        __TS__ArrayForEach(
            cells,
            function(____, cell, i)
                if i == board.spawned then
                    cell:SetStyle({scale = 1 - 0.85 * (1 - t) ^ 3})
                end
                if __TS__ArrayIncludes(board.merged, i) then
                    cell:SetStyle({scale = 1 + 0.1 * math.sin(t * math.pi)})
                end
            end
        )
        animating = t < 1
    end
    UI.SetRoot(page:GetRoot())
    layout(nil)
    paint(nil)
    local shifts = {{key = KEY_LEFT, alt = KEY_A, dir = 1}, {key = KEY_RIGHT, alt = KEY_D, dir = -1}, {key = KEY_UP, alt = KEY_W, dir = 4}, {key = KEY_DOWN, alt = KEY_S, dir = -4}}
    SubscribeToEvent(
        "Update",
        function()
            if UI.GetWidth() ~= viewportWidth or UI.GetHeight() ~= viewportHeight then
                animating = false
                layout(nil)
                paint(nil)
            end
            if animating then
                animate(
                    nil,
                    time:GetTimeStep()
                )
            end
            if __TS__ArraySome(
                shifts,
                function(____, shift)
                    if input:GetKeyPress(shift.key) or input:GetKeyPress(shift.alt) then
                        shiftBoard(nil, shift.dir)
                        return true
                    end
                    return false
                end
            ) then
                return
            end
            if input:GetKeyPress(KEY_R) then
                animating = false
                board = __TS__New(Board)
                paint(nil)
            end
        end
    )
    return {
        page = page,
        down = down,
        up = up,
        cells = cells,
        slots = slots,
        state = function() return board end
    }
end
function Start()
    Game:start()
end
return ____exports
