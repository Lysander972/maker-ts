-- @need implementation: impl-public-site
local function catalog()
    return {
        coins   = {coins = 30, vouchers = 0, limit = 2, label = "Paid"},
        voucher = {coins = 0,  vouchers = 1, limit = 2, label = "Redeemed"},
        gift    = {coins = 0,  vouchers = 0, limit = 1, label = "Claimed"},
        mixed   = {coins = 20, vouchers = 1, limit = 1, label = "Combined"},
    }
end

local currencies = {
    coins = {coins = true},
    voucher = {vouchers = true},
    gift = {},
    mixed = {coins = true, vouchers = true},
}

local function checkOffers(offers)
    for mode, allowed in pairs(currencies) do
        local offer = assert(offers[mode], mode)
        assert(type(offer.limit) == "number", mode .. ".limit")
        assert(type(offer.label) == "string", mode .. ".label")
        for _, key in ipairs({"coins", "vouchers"}) do
            local amount = offer[key]
            assert(type(amount) == "number", mode .. "." .. key)
            assert(allowed[key] or amount == 0, mode .. "." .. key)
        end
    end
end
checkOffers(catalog())

local Shop = {}
Shop.__index = Shop

function Shop.new(coins, vouchers, stock)
    return setmetatable({
        coins = coins, vouchers = vouchers, stock = stock, offers = catalog()
    }, Shop)
end

function Shop:buy(mode)
    local offer = self.offers[mode]
    if self.stock == 0 then return "Sold out" end
    if offer.limit == 0 then return "Limit" end
    if self.coins < offer.coins then return "Need coins" end
    if self.vouchers < offer.vouchers then return "Need voucher" end

    self.coins = self.coins - offer.coins
    self.vouchers = self.vouchers - offer.vouchers
    self.stock = self.stock - 1
    offer.limit = offer.limit - 1
    return offer.label
end

function Shop:state(mode)
    return table.concat({self.coins, self.vouchers, self.stock, self.offers[mode].limit}, ",")
end

return Shop
