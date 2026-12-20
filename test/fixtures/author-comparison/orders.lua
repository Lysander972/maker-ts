-- @need verification: verification-public-site
local Shop = require("shop")

function Start()
    for _, mode in ipairs({"coins", "voucher", "gift", "mixed"}) do
        for _, coins in ipairs({0, 19, 20, 29, 30, 60}) do
            for vouchers = 0, 2 do
                for stock = 0, 2 do
                    local shop = Shop.new(coins, vouchers, stock)
                    local row = {mode, coins, vouchers, stock}
                    for step = 1, 2 do
                        local result = shop:buy(mode)
                        row[#row+1] = step .. ":" .. result .. ":" .. shop:state(mode)
                    end
                    log:Write(LOG_INFO, "ORDER " .. table.concat(row, "|"))
                end
            end
        end
    end
end
