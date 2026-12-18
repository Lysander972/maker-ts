-- @need implementation: impl-maker-store-sample
local state = { balance = 0, product = "Starlight Expedition Collector's Backpack" }

function state:GetProduct()
    return self.product
end

function state:GetBalance()
    return self.balance
end

function state:SetBalance(balance)
    self.balance = balance
end

function state:Purchase(price)
    if self.balance < price then
        return "insufficient"
    end
    self.balance = self.balance - price
    return "purchased"
end

return { store = state }
