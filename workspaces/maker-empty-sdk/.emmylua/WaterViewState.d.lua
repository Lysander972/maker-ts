---@meta

--- Auto-generated from Graphics/WaterViewState

--- WaterQueryStatus enum values
---@alias WaterQueryStatus integer

---@type WaterQueryStatus
WATER_NO_DOMAIN = WATER_NO_DOMAIN
---@type WaterQueryStatus
WATER_QUERY_UNKNOWN = WATER_QUERY_UNKNOWN
---@type WaterQueryStatus
WATER_ABOVE = WATER_ABOVE
---@type WaterQueryStatus
WATER_UNDERWATER = WATER_UNDERWATER

---@class WaterViewState : Object
WaterViewState = {}

--- Return whether this view's actual attachments and backend support the Water pipeline. Water materials are
--- not drawn without an enabled water pass, linear HDR, compute and single sampling or forward 4x MSAA, so scripts
--- can use a fallback material. Graphics must support readable depth at the actual format/sample count.
--- Capability eligibility is independent of backend validation coverage. Frozen once per rendered frame.
---@return boolean
function WaterViewState:IsSupported() end

---@return WaterQueryStatus
function WaterViewState:GetStatus() end

---@return boolean
function WaterViewState:IsValid() end

---@return boolean
function WaterViewState:IsUnderwater() end

---@return boolean
function WaterViewState:IsWaterlineActive() end

---@return WaterBody
function WaterViewState:GetBody() end

---@return number
function WaterViewState:GetImmersionDepth() end

---@return Vector3
function WaterViewState:GetQueryPosition() end

---@return number
function WaterViewState:GetQueryTime() end

---@return integer
function WaterViewState:GetLatencyFrames() end

---@return integer
function WaterViewState:GetLatencyMSec() end

---@return string
function WaterViewState:GetLastError() end

