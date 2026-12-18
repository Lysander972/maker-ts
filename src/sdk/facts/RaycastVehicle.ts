import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Physics/RaycastVehicle
// ---@class RaycastVehicle : LogicComponent
// ---@overload fun(): RaycastVehicle
// ---@field RIGHT_UP_FORWARD IntVector3
// ---@field RIGHT_FORWARD_UP IntVector3
// ---@field UP_FORWARD_RIGHT IntVector3
// ---@field UP_RIGHT_FORWARD IntVector3
// ---@field FORWARD_RIGHT_UP IntVector3
// ---@field FORWARD_UP_RIGHT IntVector3
// ---@return RaycastVehicle
// ---@param context Context
// ---@return nil
// ---@return nil
// ---@param wheelNode Node
// ---@param wheelDirection Vector3
// ---@param wheelAxle Vector3
// ---@param restLength number
// ---@param wheelRadius number
// ---@param frontWheel boolean
// ---@return nil
// ---@return nil
// ---@param wheel integer
// ---@param interpolated boolean
// ---@return nil
// ---@param wheel integer
// ---@param steeringValue number
// ---@return nil
// ---@param wheel integer
// ---@param stiffness number
// ---@return nil
// ---@param wheel integer
// ---@param damping number
// ---@return nil
// ---@param wheel integer
// ---@param compression number
// ---@return nil
// ---@param wheel integer
// ---@param slip number
// ---@return nil
// ---@param wheel integer
// ---@param rollInfluence number
// ---@return nil
// ---@param wheel integer
// ---@param force number
// ---@return nil
// ---@param wheel integer
// ---@param force number
// ---@return nil
// ---@param wheel integer
// ---@param wheelRadius number
// ---@return nil
// ---@return nil
// ---@param wheel integer
// ---@param length number
// ---@return nil
// ---@param wheel integer
// ---@param factor number
// ---@return nil
// ---@param wheel integer
// ---@return boolean
// ---@param wheel integer
// ---@param maxSuspensionTravel number
// ---@return nil
// ---@param wheel integer
// ---@param direction Vector3
// ---@return nil
// ---@param wheel integer
// ---@param axle Vector3
// ---@return nil
// ---@param speed number
// ---@return nil
// ---@param wheel integer
// ---@param skid number
// ---@return nil
// ---@param rpm number
// ---@return nil
// ---@param coordinateSystem? IntVector3
// ---@return nil
// ---@return nil
// ---@param wheel integer
// ---@return Vector3
// ---@param wheel integer
// ---@return Quaternion
// ---@param wheel integer
// ---@return Vector3
// ---@return integer
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@return number
// ---@param wheel integer
// ---@return number
// ---@param wheel integer
// ---@return Vector3
// ---@param wheel integer
// ---@return boolean
// ---@param wheel integer
// ---@return Vector3
// ---@param wheel integer
// ---@return Vector3
// ---@param wheel integer
// ---@return Vector3
// ---@return number
// ---@return IntVector3
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'RaycastVehicle',
      documentation: '',
      invocation: 'global',
      declaration: 'RaycastVehicle : LogicComponent',
      annotations: [],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 7,
      kind: 'field',
      owner: 'RaycastVehicle',
      name: 'RIGHT_UP_FORWARD',
      documentation: '',
      invocation: 'instance',
      declaration: 'RIGHT_UP_FORWARD IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 8,
      kind: 'field',
      owner: 'RaycastVehicle',
      name: 'RIGHT_FORWARD_UP',
      documentation: '',
      invocation: 'instance',
      declaration: 'RIGHT_FORWARD_UP IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 9,
      kind: 'field',
      owner: 'RaycastVehicle',
      name: 'UP_FORWARD_RIGHT',
      documentation: '',
      invocation: 'instance',
      declaration: 'UP_FORWARD_RIGHT IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 10,
      kind: 'field',
      owner: 'RaycastVehicle',
      name: 'UP_RIGHT_FORWARD',
      documentation: '',
      invocation: 'instance',
      declaration: 'UP_RIGHT_FORWARD IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 11,
      kind: 'field',
      owner: 'RaycastVehicle',
      name: 'FORWARD_RIGHT_UP',
      documentation: '',
      invocation: 'instance',
      declaration: 'FORWARD_RIGHT_UP IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 12,
      kind: 'field',
      owner: 'RaycastVehicle',
      name: 'FORWARD_UP_RIGHT',
      documentation: '',
      invocation: 'instance',
      declaration: 'FORWARD_UP_RIGHT IntVector3',
      annotations: [],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'RaycastVehicle',
      documentation: '',
      invocation: 'global',
      declaration: 'RaycastVehicle = {}',
      annotations: ['@overload fun(): RaycastVehicle'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 16,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'RaycastVehicle.new() end',
      annotations: ['@return RaycastVehicle'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 20,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'RegisterObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:RegisterObject(context) end',
      annotations: ['@param context Context', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 23,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'ApplyAttributes',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:ApplyAttributes() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 32,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'AddWheel',
      documentation: '',
      invocation: 'instance',
      declaration:
        'RaycastVehicle:AddWheel(wheelNode, wheelDirection, wheelAxle, restLength, wheelRadius, frontWheel) end',
      annotations: [
        '@param wheelNode Node',
        '@param wheelDirection Vector3',
        '@param wheelAxle Vector3',
        '@param restLength number',
        '@param wheelRadius number',
        '@param frontWheel boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 35,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'ResetSuspension',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:ResetSuspension() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 40,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'UpdateWheelTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:UpdateWheelTransform(wheel, interpolated) end',
      annotations: ['@param wheel integer', '@param interpolated boolean', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 45,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetSteeringValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetSteeringValue(wheel, steeringValue) end',
      annotations: ['@param wheel integer', '@param steeringValue number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 50,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetWheelSuspensionStiffness',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetWheelSuspensionStiffness(wheel, stiffness) end',
      annotations: ['@param wheel integer', '@param stiffness number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 55,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetWheelDampingRelaxation',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetWheelDampingRelaxation(wheel, damping) end',
      annotations: ['@param wheel integer', '@param damping number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 60,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetWheelDampingCompression',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetWheelDampingCompression(wheel, compression) end',
      annotations: ['@param wheel integer', '@param compression number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 65,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetWheelFrictionSlip',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetWheelFrictionSlip(wheel, slip) end',
      annotations: ['@param wheel integer', '@param slip number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 70,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetWheelRollInfluence',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetWheelRollInfluence(wheel, rollInfluence) end',
      annotations: ['@param wheel integer', '@param rollInfluence number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 75,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetEngineForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetEngineForce(wheel, force) end',
      annotations: ['@param wheel integer', '@param force number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 80,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetBrake',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetBrake(wheel, force) end',
      annotations: ['@param wheel integer', '@param force number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 85,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetWheelRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetWheelRadius(wheel, wheelRadius) end',
      annotations: ['@param wheel integer', '@param wheelRadius number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 88,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'ResetWheels',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:ResetWheels() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 93,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetWheelRestLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetWheelRestLength(wheel, length) end',
      annotations: ['@param wheel integer', '@param length number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 98,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetWheelSkidInfo',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetWheelSkidInfo(wheel, factor) end',
      annotations: ['@param wheel integer', '@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 102,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'WheelIsGrounded',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:WheelIsGrounded(wheel) end',
      annotations: ['@param wheel integer', '@return boolean'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 107,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetMaxSuspensionTravel',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetMaxSuspensionTravel(wheel, maxSuspensionTravel) end',
      annotations: ['@param wheel integer', '@param maxSuspensionTravel number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 112,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetWheelDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetWheelDirection(wheel, direction) end',
      annotations: ['@param wheel integer', '@param direction Vector3', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 117,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetWheelAxle',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetWheelAxle(wheel, axle) end',
      annotations: ['@param wheel integer', '@param axle Vector3', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 121,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetMaxSideSlipSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetMaxSideSlipSpeed(speed) end',
      annotations: ['@param speed number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 126,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetWheelSkidInfoCumulative',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetWheelSkidInfoCumulative(wheel, skid) end',
      annotations: ['@param wheel integer', '@param skid number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 130,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetInAirRPM',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetInAirRPM(rpm) end',
      annotations: ['@param rpm number', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 134,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'SetCoordinateSystem',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:SetCoordinateSystem(coordinateSystem) end',
      annotations: ['@param coordinateSystem? IntVector3', '@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 137,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'Init',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:Init() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 141,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelPosition(wheel) end',
      annotations: ['@param wheel integer', '@return Vector3'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 145,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelRotation(wheel) end',
      annotations: ['@param wheel integer', '@return Quaternion'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 149,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelConnectionPoint',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelConnectionPoint(wheel) end',
      annotations: ['@param wheel integer', '@return Vector3'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 152,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetNumWheels',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetNumWheels() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 156,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetSteeringValue',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetSteeringValue(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 160,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelSuspensionStiffness',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelSuspensionStiffness(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 164,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelDampingRelaxation',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelDampingRelaxation(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 168,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelDampingCompression',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelDampingCompression(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 172,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelFrictionSlip',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelFrictionSlip(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 176,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelRollInfluence',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelRollInfluence(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 180,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetEngineForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetEngineForce(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 184,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetBrake',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetBrake(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 188,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelRadius',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelRadius(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 192,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelRestLength',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelRestLength(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 196,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelSkidInfo',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelSkidInfo(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 200,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetMaxSuspensionTravel',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetMaxSuspensionTravel(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 204,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelSideSlipSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelSideSlipSpeed(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 207,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetMaxSideSlipSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetMaxSideSlipSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 211,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelSkidInfoCumulative',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelSkidInfoCumulative(wheel) end',
      annotations: ['@param wheel integer', '@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 215,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelDirection(wheel) end',
      annotations: ['@param wheel integer', '@return Vector3'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 219,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'IsFrontWheel',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:IsFrontWheel(wheel) end',
      annotations: ['@param wheel integer', '@return boolean'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 223,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetWheelAxle',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetWheelAxle(wheel) end',
      annotations: ['@param wheel integer', '@return Vector3'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 227,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetContactPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetContactPosition(wheel) end',
      annotations: ['@param wheel integer', '@return Vector3'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 231,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetContactNormal',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetContactNormal(wheel) end',
      annotations: ['@param wheel integer', '@return Vector3'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 234,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetInAirRPM',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetInAirRPM() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/RaycastVehicle.d.lua',
      line: 237,
      kind: 'function',
      owner: 'RaycastVehicle',
      name: 'GetCoordinateSystem',
      documentation: '',
      invocation: 'instance',
      declaration: 'RaycastVehicle:GetCoordinateSystem() end',
      annotations: ['@return IntVector3'],
    },
  ]
}
