-- @need verification: verification-public-site
local UI = require("urhox-libs/UI")

function Start()
    UI.Init({theme = "default-dark"})
    local calls = 0
    local function buy()
        calls = calls + 1
        log:Write(LOG_INFO, "buy called")
    end

    local page = UI.LoadJSON("ui/shop.ui.json", {purchase = buy})
    UI.SetRoot(page:GetRoot())
    local clicks = 0
    local function click()
        clicks = clicks + 1
        page:Find("buy"):OnClick()
        local trace = "Clicks: " .. clicks .. "    Callbacks: " .. calls
        page:Find("trace"):SetText(trace)
        if calls > 0 then page:Find("status"):SetText("Purchased") end
        log:Write(LOG_INFO, trace)
    end
    click()
end
