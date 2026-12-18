import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from VoxelPhysics/VoxelAssembly
// ---@class VoxelMemberStress
// ---@overload fun(): VoxelMemberStress
// ---@field force Vector3
// ---@field torque Vector3
// ---@field forceFactor number
// ---@field torqueFactor number
// ---@field breakFactor number
// ---@return VoxelMemberStress
// ---@class VoxelAssembly : Component
// ---@field volumeCount integer
// ---@field mass number
// ---@field rootVolume VoxelVolume
// ---@field linearVelocity Vector3
// ---@field angularVelocity Vector3
// ---@field linearDamping number
// ---@field angularDamping number
// ---@field gravityFactor number
// ---@field useGravity boolean
// ---@field ccdEnabled boolean
// --- Add a finalized standalone dynamic volume. Repeated additions share one
// --- compound rebuild at the next physics safe point.
// ---@param volume VoxelVolume
// ---@return boolean
// --- Detach a member as a standalone body. newRoot is required only when the caller wants to
// --- override deterministic root selection after removing the current root.
// ---@param volume VoxelVolume
// ---@param newRoot? VoxelVolume
// ---@return boolean
// --- Return true if the volume belongs to this assembly.
// ---@param volume VoxelVolume
// ---@return boolean
// --- Return volume count.
// ---@return integer
// --- Return volume.
// ---@param index integer
// ---@return VoxelVolume
// --- Select the member Node that defines the stable gameplay transform of the assembly.
// ---@param volume VoxelVolume
// ---@return nil
// --- Return root volume.
// ---@return VoxelVolume
// --- Replace the shared body with one standalone dynamic body per member.
// ---@return nil
// --- Rigid-body façade. All values are world-space and operate on the shared body.
// ---@param force Vector3
// ---@return nil
// --- Apply force in newtons at the specified world-space position.
// ---@param force Vector3
// ---@param worldPosition Vector3
// ---@return nil
// --- Apply impulse in newton-seconds.
// ---@param impulse Vector3
// ---@return nil
// --- Apply impulse in newton-seconds.
// ---@param impulse Vector3
// ---@param worldPosition Vector3
// ---@return nil
// --- Apply torque in newton-metres.
// ---@param torque Vector3
// ---@return nil
// --- Apply angular impulse in newton-metre-seconds.
// ---@param impulse Vector3
// ---@return nil
// --- Clear accumulated force and torque without clearing velocity.
// ---@return nil
// --- Return world-space velocity at the specified world-space point.
// ---@param worldPosition Vector3
// ---@return Vector3
// --- Density-derived mass summed over all current members. There is intentionally no SetMass.
// ---@return number
// --- Return linear velocity in world space, in metres per second.
// ---@return Vector3
// --- Set linear velocity in world space, in metres per second.
// ---@param velocity Vector3
// ---@return nil
// --- Return angular velocity in world space, in radians per second.
// ---@return Vector3
// --- Set angular velocity in world space, in radians per second.
// ---@param velocity Vector3
// ---@return nil
// --- Set linear damping.
// ---@param damping number
// ---@return nil
// --- Return linear damping.
// ---@return number
// --- Set angular damping.
// ---@param damping number
// ---@return nil
// --- Return angular damping.
// ---@return number
// --- Set gravity factor.
// ---@param factor number
// ---@return nil
// --- Return gravity factor.
// ---@return number
// --- Set use gravity.
// ---@param enable boolean
// ---@return nil
// --- Return true if gravity affects the shared body.
// ---@return boolean
// --- Set ccd enabled.
// ---@param enable boolean
// ---@return nil
// --- Return true if continuous collision detection is enabled.
// ---@return boolean
// --- Wake the solver body.
// ---@return nil
// --- Return whether the assembly's shared rigid body is active (not sleeping).
// ---@return boolean
// --- Configure the intact reaction force and torque thresholds used by automatic member detachment.
// --- Remaining voxel occupancy weakens these thresholds after damage. A positive finite
// --- threshold enables that channel; non-positive values disable it.
// ---@param volume VoxelVolume
// ---@param breakForce number
// ---@param breakTorque number
// ---@return nil
// --- Make both break channels infinitely strong again.
// ---@param volume VoxelVolume
// ---@return nil
// --- Whether at least one finite positive force or torque threshold is configured.
// ---@param volume VoxelVolume
// ---@return boolean
// --- Return the latest post-step reaction estimate and normalized break factor.
// ---@param volume VoxelVolume
// ---@return VoxelMemberStress
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'VoxelMemberStress',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelMemberStress',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 7,
      kind: 'field',
      owner: 'VoxelMemberStress',
      name: 'force',
      documentation: '',
      invocation: 'instance',
      declaration: 'force Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 8,
      kind: 'field',
      owner: 'VoxelMemberStress',
      name: 'torque',
      documentation: '',
      invocation: 'instance',
      declaration: 'torque Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 9,
      kind: 'field',
      owner: 'VoxelMemberStress',
      name: 'forceFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'forceFactor number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 10,
      kind: 'field',
      owner: 'VoxelMemberStress',
      name: 'torqueFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'torqueFactor number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 11,
      kind: 'field',
      owner: 'VoxelMemberStress',
      name: 'breakFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'breakFactor number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 12,
      kind: 'value',
      owner: '',
      name: 'VoxelMemberStress',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelMemberStress = {}',
      annotations: ['@overload fun(): VoxelMemberStress'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 15,
      kind: 'function',
      owner: 'VoxelMemberStress',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'VoxelMemberStress.new() end',
      annotations: ['@return VoxelMemberStress'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 18,
      kind: 'class',
      owner: '',
      name: 'VoxelAssembly',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelAssembly : Component',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 19,
      kind: 'field',
      owner: 'VoxelAssembly',
      name: 'volumeCount',
      documentation: '',
      invocation: 'instance',
      declaration: 'volumeCount integer',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 20,
      kind: 'field',
      owner: 'VoxelAssembly',
      name: 'mass',
      documentation: '',
      invocation: 'instance',
      declaration: 'mass number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 21,
      kind: 'field',
      owner: 'VoxelAssembly',
      name: 'rootVolume',
      documentation: '',
      invocation: 'instance',
      declaration: 'rootVolume VoxelVolume',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 22,
      kind: 'field',
      owner: 'VoxelAssembly',
      name: 'linearVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearVelocity Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 23,
      kind: 'field',
      owner: 'VoxelAssembly',
      name: 'angularVelocity',
      documentation: '',
      invocation: 'instance',
      declaration: 'angularVelocity Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 24,
      kind: 'field',
      owner: 'VoxelAssembly',
      name: 'linearDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'linearDamping number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 25,
      kind: 'field',
      owner: 'VoxelAssembly',
      name: 'angularDamping',
      documentation: '',
      invocation: 'instance',
      declaration: 'angularDamping number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 26,
      kind: 'field',
      owner: 'VoxelAssembly',
      name: 'gravityFactor',
      documentation: '',
      invocation: 'instance',
      declaration: 'gravityFactor number',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 27,
      kind: 'field',
      owner: 'VoxelAssembly',
      name: 'useGravity',
      documentation: '',
      invocation: 'instance',
      declaration: 'useGravity boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 28,
      kind: 'field',
      owner: 'VoxelAssembly',
      name: 'ccdEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'ccdEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 29,
      kind: 'value',
      owner: '',
      name: 'VoxelAssembly',
      documentation: '',
      invocation: 'global',
      declaration: 'VoxelAssembly = {}',
      annotations: [],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 35,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'AddVolume',
      documentation:
        'Add a finalized standalone dynamic volume. Repeated additions share one\ncompound rebuild at the next physics safe point.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:AddVolume(volume) end',
      annotations: ['@param volume VoxelVolume', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 42,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'RemoveVolume',
      documentation:
        'Detach a member as a standalone body. newRoot is required only when the caller wants to\noverride deterministic root selection after removing the current root.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:RemoveVolume(volume, newRoot) end',
      annotations: ['@param volume VoxelVolume', '@param newRoot? VoxelVolume', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 47,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'ContainsVolume',
      documentation: 'Return true if the volume belongs to this assembly.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:ContainsVolume(volume) end',
      annotations: ['@param volume VoxelVolume', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 51,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetVolumeCount',
      documentation: 'Return volume count.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetVolumeCount() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 56,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetVolume',
      documentation: 'Return volume.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetVolume(index) end',
      annotations: ['@param index integer', '@return VoxelVolume'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 61,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'SetRootVolume',
      documentation:
        'Select the member Node that defines the stable gameplay transform of the assembly.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:SetRootVolume(volume) end',
      annotations: ['@param volume VoxelVolume', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 65,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetRootVolume',
      documentation: 'Return root volume.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetRootVolume() end',
      annotations: ['@return VoxelVolume'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 69,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'Dissolve',
      documentation: 'Replace the shared body with one standalone dynamic body per member.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:Dissolve() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 74,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'ApplyForce',
      documentation:
        'Rigid-body façade. All values are world-space and operate on the shared body.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:ApplyForce(force) end',
      annotations: ['@param force Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 80,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'ApplyForce',
      documentation: 'Apply force in newtons at the specified world-space position.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:ApplyForce(force, worldPosition) end',
      annotations: ['@param force Vector3', '@param worldPosition Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 85,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'ApplyImpulse',
      documentation: 'Apply impulse in newton-seconds.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:ApplyImpulse(impulse) end',
      annotations: ['@param impulse Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 91,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'ApplyImpulse',
      documentation: 'Apply impulse in newton-seconds.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:ApplyImpulse(impulse, worldPosition) end',
      annotations: ['@param impulse Vector3', '@param worldPosition Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 96,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'ApplyTorque',
      documentation: 'Apply torque in newton-metres.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:ApplyTorque(torque) end',
      annotations: ['@param torque Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 101,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'ApplyTorqueImpulse',
      documentation: 'Apply angular impulse in newton-metre-seconds.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:ApplyTorqueImpulse(impulse) end',
      annotations: ['@param impulse Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 105,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'ResetForces',
      documentation: 'Clear accumulated force and torque without clearing velocity.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:ResetForces() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 110,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetVelocityAtPoint',
      documentation: 'Return world-space velocity at the specified world-space point.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetVelocityAtPoint(worldPosition) end',
      annotations: ['@param worldPosition Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 114,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetMass',
      documentation:
        'Density-derived mass summed over all current members. There is intentionally no SetMass.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetMass() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 118,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetLinearVelocity',
      documentation: 'Return linear velocity in world space, in metres per second.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetLinearVelocity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 123,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'SetLinearVelocity',
      documentation: 'Set linear velocity in world space, in metres per second.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:SetLinearVelocity(velocity) end',
      annotations: ['@param velocity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 127,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetAngularVelocity',
      documentation: 'Return angular velocity in world space, in radians per second.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetAngularVelocity() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 132,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'SetAngularVelocity',
      documentation: 'Set angular velocity in world space, in radians per second.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:SetAngularVelocity(velocity) end',
      annotations: ['@param velocity Vector3', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 137,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'SetLinearDamping',
      documentation: 'Set linear damping.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:SetLinearDamping(damping) end',
      annotations: ['@param damping number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 141,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetLinearDamping',
      documentation: 'Return linear damping.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetLinearDamping() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 146,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'SetAngularDamping',
      documentation: 'Set angular damping.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:SetAngularDamping(damping) end',
      annotations: ['@param damping number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 150,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetAngularDamping',
      documentation: 'Return angular damping.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetAngularDamping() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 155,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'SetGravityFactor',
      documentation: 'Set gravity factor.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:SetGravityFactor(factor) end',
      annotations: ['@param factor number', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 159,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetGravityFactor',
      documentation: 'Return gravity factor.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetGravityFactor() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 164,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'SetUseGravity',
      documentation: 'Set use gravity.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:SetUseGravity(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 168,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetUseGravity',
      documentation: 'Return true if gravity affects the shared body.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetUseGravity() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 173,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'SetCcdEnabled',
      documentation: 'Set ccd enabled.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:SetCcdEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 177,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'IsCcdEnabled',
      documentation: 'Return true if continuous collision detection is enabled.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:IsCcdEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 181,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'Activate',
      documentation: 'Wake the solver body.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:Activate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 185,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'IsActive',
      documentation: "Return whether the assembly's shared rigid body is active (not sleeping).",
      invocation: 'instance',
      declaration: 'VoxelAssembly:IsActive() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 194,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'SetMemberBreakThreshold',
      documentation:
        'Configure the intact reaction force and torque thresholds used by automatic member detachment.\nRemaining voxel occupancy weakens these thresholds after damage. A positive finite\nthreshold enables that channel; non-positive values disable it.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:SetMemberBreakThreshold(volume, breakForce, breakTorque) end',
      annotations: [
        '@param volume VoxelVolume',
        '@param breakForce number',
        '@param breakTorque number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 199,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'ClearMemberBreakThreshold',
      documentation: 'Make both break channels infinitely strong again.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:ClearMemberBreakThreshold(volume) end',
      annotations: ['@param volume VoxelVolume', '@return nil'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 204,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'IsMemberBreakable',
      documentation:
        'Whether at least one finite positive force or torque threshold is configured.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:IsMemberBreakable(volume) end',
      annotations: ['@param volume VoxelVolume', '@return boolean'],
    },
    {
      source: '.emmylua/VoxelAssembly.d.lua',
      line: 209,
      kind: 'function',
      owner: 'VoxelAssembly',
      name: 'GetMemberStress',
      documentation: 'Return the latest post-step reaction estimate and normalized break factor.',
      invocation: 'instance',
      declaration: 'VoxelAssembly:GetMemberStress(volume) end',
      annotations: ['@param volume VoxelVolume', '@return VoxelMemberStress'],
    },
  ]
}
