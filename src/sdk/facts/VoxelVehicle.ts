import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from VoxelPhysics/VoxelVehicle
// ---@class VoxelVehicle : Component
// ---@field maxDriveForce number
// ---@field maxSteerAngle number
// ---@field steerSpeedFalloff number
// ---@field maxSpeed number
// ---@field grip number
// ---@field rollingResistance number
// ---@field skidSteer boolean
// ---@field forwardSpeed number
// ---@field wheelCount integer
// --- Add a suspension corner (chassis-local attach point). Wheels are usually authored
// --- once at assembly; the array serializes with the component.
// ---@param attachLocal Vector3
// ---@param radius number
// ---@param restLength number
// ---@param stiffness number
// ---@param damping number
// ---@param steers boolean
// ---@param drives boolean
// ---@return nil
// --- Clear wheels.
// ---@return nil
// --- Return wheel count.
// ---@return integer
// --- Driver intent for the coming steps: throttle and steer in [-1, 1], brake in [0, 1]. Call
// --- once per rendered frame after adding the wheels at assembly time.
// ---@param throttle number
// ---@param steer number
// ---@param brake number
// ---@return nil
// --- Peak drive force per driven wheel (N) and max steering lock (degrees).
// ---@param force number
// ---@return nil
// --- Return max drive force.
// ---@return number
// --- Set maximum steering angle in degrees.
// ---@param degrees number
// ---@return nil
// --- Return maximum steering angle in degrees.
// ---@return number
// --- Speed-sensitive steering falloff (per m/s): the effective steer angle is
// --- maxSteerAngle / (1 + |forwardSpeed| * falloff) — full lock when parking, less at
// --- speed so a fast turn stays an arc instead of a slide. 0 disables, default 0.08.
// ---@param perMs number
// ---@return nil
// --- Return steer speed falloff.
// ---@return number
// --- Top speed (m/s): drive force fades linearly to zero as forward speed approaches it;
// --- braking by opposite throttle keeps full authority. 0 = unlimited (default), but with
// --- no aerodynamic drag a constant drive force pushes even a bulldozer to highway speed. A
// --- deliberately low cap is part of a heavy machine's handling model.
// ---@param metersPerSecond number
// ---@return nil
// --- Return max speed.
// ---@return number
// --- Tyre grip: lateral slip is cancelled up to this fraction per step (0-1). Lower drifts.
// ---@param grip number
// ---@return nil
// --- Return grip.
// ---@return number
// --- Rolling resistance on coasting wheels: this fraction of the roll speed is cancelled
// --- per step (default 0.02 ≈ 1.2/s at 60 Hz — what stops an idle car). Aircraft landing
// --- gear must set it much lower or the takeoff roll saturates at walking pace: 0.02
// --- per step on free-rolling gear eats a fighter's entire thrust by ~6 m/s (measured).
// ---@param perStep number
// ---@return nil
// --- Return rolling resistance.
// ---@return number
// --- Ground speed along the chassis forward axis, m/s (telemetry).
// ---@return number
// --- Per-wheel suspension state, refreshed every solver step. What wheel VISUALS need:
// --- the wheel centre sits (restLength - compression) below the attach point.
// ---@param index integer
// ---@return number
// --- Return true if the wheel suspension ray is supported.
// ---@param index integer
// ---@return boolean
// --- Tank-style differential steering for tracked vehicles. Steer input scales the drive
// --- force per side instead of yawing wheels: full steer with zero throttle pivots in
// --- place. Front-wheel yaw steering is hopeless on a six-wheel tracked layout — the four
// --- straight wheels' lateral grip simply out-votes it.
// ---@param enable boolean
// ---@return nil
// --- Return true if differential skid steering is enabled.
// ---@return boolean
// --- Per-wheel steering authority in [-1, 1]; negative counter-steers (forklift rear
// --- axle). AddWheel's bool is shorthand for 1 or 0.
// ---@param index integer
// ---@param factor number
// ---@return nil
// --- Return wheel steer factor.
// ---@param index integer
// ---@return number
// --- World-space ground contact of the wheel's ray (valid while grounded). Wheel visuals
// --- that sit radius above this point kiss the ground at ANY body roll or pitch.
// ---@param index integer
// ---@return Vector3
// --- Last solver-step steer angle in degrees for this wheel (0 if skid-steering).
// ---@param index integer
// ---@return number
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'VoxelVehicle',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelVehicle : Component',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 6,
      kind: 'field',
      owner: 'VoxelVehicle',
      name: 'maxDriveForce',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxDriveForce number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 7,
      kind: 'field',
      owner: 'VoxelVehicle',
      name: 'maxSteerAngle',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxSteerAngle number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 8,
      kind: 'field',
      owner: 'VoxelVehicle',
      name: 'steerSpeedFalloff',
      documentation: '',
      invocation: 'instance',
      declaration: 'steerSpeedFalloff number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 9,
      kind: 'field',
      owner: 'VoxelVehicle',
      name: 'maxSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'maxSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 10,
      kind: 'field',
      owner: 'VoxelVehicle',
      name: 'grip',
      documentation: '',
      invocation: 'instance',
      declaration: 'grip number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 11,
      kind: 'field',
      owner: 'VoxelVehicle',
      name: 'rollingResistance',
      documentation: '',
      invocation: 'instance',
      declaration: 'rollingResistance number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 12,
      kind: 'field',
      owner: 'VoxelVehicle',
      name: 'skidSteer',
      documentation: '',
      invocation: 'instance',
      declaration: 'skidSteer boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 13,
      kind: 'field',
      owner: 'VoxelVehicle',
      name: 'forwardSpeed',
      documentation: '',
      invocation: 'instance',
      declaration: 'forwardSpeed number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 14,
      kind: 'field',
      owner: 'VoxelVehicle',
      name: 'wheelCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'wheelCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'VoxelVehicle',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelVehicle = {}',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 27,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'AddWheel',
      documentation:
        'Add a suspension corner (chassis-local attach point). Wheels are usually authored\nonce at assembly; the array serializes with the component.',
      invocation: 'instance',
      declaration:
        'VoxelVehicle:AddWheel(attachLocal, radius, restLength, stiffness, damping, steers, drives) end',
      annotations: [
        '@param attachLocal Vector3',
        '@param radius number',
        '@param restLength number',
        '@param stiffness number',
        '@param damping number',
        '@param steers boolean',
        '@param drives boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 31,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'ClearWheels',
      documentation: 'Clear wheels.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:ClearWheels() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 35,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetWheelCount',
      documentation: 'Return wheel count.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetWheelCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 43,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'SetInput',
      documentation:
        'Driver intent for the coming steps: throttle and steer in [-1, 1], brake in [0, 1]. Call\nonce per rendered frame after adding the wheels at assembly time.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:SetInput(throttle, steer, brake) end',
      annotations: [
        '@param throttle number',
        '@param steer number',
        '@param brake number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 48,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'SetMaxDriveForce',
      documentation: 'Peak drive force per driven wheel (N) and max steering lock (degrees).',
      invocation: 'instance',
      declaration: 'VoxelVehicle:SetMaxDriveForce(force) end',
      annotations: ['@param force number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 52,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetMaxDriveForce',
      documentation: 'Return max drive force.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetMaxDriveForce() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 57,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'SetMaxSteerAngle',
      documentation: 'Set maximum steering angle in degrees.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:SetMaxSteerAngle(degrees) end',
      annotations: ['@param degrees number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 61,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetMaxSteerAngle',
      documentation: 'Return maximum steering angle in degrees.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetMaxSteerAngle() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 68,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'SetSteerSpeedFalloff',
      documentation:
        'Speed-sensitive steering falloff (per m/s): the effective steer angle is\nmaxSteerAngle / (1 + |forwardSpeed| * falloff) — full lock when parking, less at\nspeed so a fast turn stays an arc instead of a slide. 0 disables, default 0.08.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:SetSteerSpeedFalloff(perMs) end',
      annotations: ['@param perMs number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 72,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetSteerSpeedFalloff',
      documentation: 'Return steer speed falloff.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetSteerSpeedFalloff() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 80,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'SetMaxSpeed',
      documentation:
        "Top speed (m/s): drive force fades linearly to zero as forward speed approaches it;\nbraking by opposite throttle keeps full authority. 0 = unlimited (default), but with\nno aerodynamic drag a constant drive force pushes even a bulldozer to highway speed. A\ndeliberately low cap is part of a heavy machine's handling model.",
      invocation: 'instance',
      declaration: 'VoxelVehicle:SetMaxSpeed(metersPerSecond) end',
      annotations: ['@param metersPerSecond number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 84,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetMaxSpeed',
      documentation: 'Return max speed.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetMaxSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 89,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'SetGrip',
      documentation:
        'Tyre grip: lateral slip is cancelled up to this fraction per step (0-1). Lower drifts.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:SetGrip(grip) end',
      annotations: ['@param grip number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 93,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetGrip',
      documentation: 'Return grip.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetGrip() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 101,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'SetRollingResistance',
      documentation:
        "Rolling resistance on coasting wheels: this fraction of the roll speed is cancelled\nper step (default 0.02 ≈ 1.2/s at 60 Hz — what stops an idle car). Aircraft landing\ngear must set it much lower or the takeoff roll saturates at walking pace: 0.02\nper step on free-rolling gear eats a fighter's entire thrust by ~6 m/s (measured).",
      invocation: 'instance',
      declaration: 'VoxelVehicle:SetRollingResistance(perStep) end',
      annotations: ['@param perStep number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 105,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetRollingResistance',
      documentation: 'Return rolling resistance.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetRollingResistance() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 109,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetForwardSpeed',
      documentation: 'Ground speed along the chassis forward axis, m/s (telemetry).',
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetForwardSpeed() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 115,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetWheelCompression',
      documentation:
        'Per-wheel suspension state, refreshed every solver step. What wheel VISUALS need:\nthe wheel centre sits (restLength - compression) below the attach point.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetWheelCompression(index) end',
      annotations: ['@param index integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 120,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'IsWheelGrounded',
      documentation: 'Return true if the wheel suspension ray is supported.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:IsWheelGrounded(index) end',
      annotations: ['@param index integer', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 128,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'SetSkidSteer',
      documentation:
        "Tank-style differential steering for tracked vehicles. Steer input scales the drive\nforce per side instead of yawing wheels: full steer with zero throttle pivots in\nplace. Front-wheel yaw steering is hopeless on a six-wheel tracked layout — the four\nstraight wheels' lateral grip simply out-votes it.",
      invocation: 'instance',
      declaration: 'VoxelVehicle:SetSkidSteer(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 132,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'IsSkidSteer',
      documentation: 'Return true if differential skid steering is enabled.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:IsSkidSteer() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 139,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'SetWheelSteerFactor',
      documentation:
        "Per-wheel steering authority in [-1, 1]; negative counter-steers (forklift rear\naxle). AddWheel's bool is shorthand for 1 or 0.",
      invocation: 'instance',
      declaration: 'VoxelVehicle:SetWheelSteerFactor(index, factor) end',
      annotations: ['@param index integer', '@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 144,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetWheelSteerFactor',
      documentation: 'Return wheel steer factor.',
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetWheelSteerFactor(index) end',
      annotations: ['@param index integer', '@return number'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 150,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetWheelContactPoint',
      documentation:
        "World-space ground contact of the wheel's ray (valid while grounded). Wheel visuals\nthat sit radius above this point kiss the ground at ANY body roll or pitch.",
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetWheelContactPoint(index) end',
      annotations: ['@param index integer', '@return Vector3'],
    },
    {
      source: '.emmylua/VoxelVehicle.d.lua',
      line: 155,
      kind: 'function',
      owner: 'VoxelVehicle',
      name: 'GetWheelSteerAngle',
      documentation: 'Last solver-step steer angle in degrees for this wheel (0 if skid-steering).',
      invocation: 'instance',
      declaration: 'VoxelVehicle:GetWheelSteerAngle(index) end',
      annotations: ['@param index integer', '@return number'],
    },
  ]
}
