/** @noSelf */
declare module 'maker/internal' {
  interface VoxelVehicle extends Omit<
    Component,
    | 'maxDriveForce'
    | 'maxSteerAngle'
    | 'steerSpeedFalloff'
    | 'maxSpeed'
    | 'grip'
    | 'rollingResistance'
    | 'skidSteer'
    | 'forwardSpeed'
    | 'wheelCount'
    | 'AddWheel'
    | 'ClearWheels'
    | 'GetWheelCount'
    | 'SetInput'
    | 'SetMaxDriveForce'
    | 'GetMaxDriveForce'
    | 'SetMaxSteerAngle'
    | 'GetMaxSteerAngle'
    | 'SetSteerSpeedFalloff'
    | 'GetSteerSpeedFalloff'
    | 'SetMaxSpeed'
    | 'GetMaxSpeed'
    | 'SetGrip'
    | 'GetGrip'
    | 'SetRollingResistance'
    | 'GetRollingResistance'
    | 'GetForwardSpeed'
    | 'GetWheelCompression'
    | 'IsWheelGrounded'
    | 'SetSkidSteer'
    | 'IsSkidSteer'
    | 'SetWheelSteerFactor'
    | 'GetWheelSteerFactor'
    | 'GetWheelContactPoint'
    | 'GetWheelSteerAngle'
  > {
    maxDriveForce: number
    maxSteerAngle: number
    steerSpeedFalloff: number
    maxSpeed: number
    grip: number
    rollingResistance: number
    skidSteer: boolean
    forwardSpeed: number
    wheelCount: number
    /**
     * Add a suspension corner (chassis-local attach point). Wheels are usually authored
     * once at assembly; the array serializes with the component.
     */
    AddWheel(
      attachLocal: Vector3,
      radius: number,
      restLength: number,
      stiffness: number,
      damping: number,
      steers: boolean,
      drives: boolean,
    ): LuaMultiReturn<[undefined]>
    /** Clear wheels. */
    ClearWheels(): LuaMultiReturn<[undefined]>
    /** Return wheel count. */
    GetWheelCount(): number
    /**
     * Driver intent for the coming steps: throttle and steer in [-1, 1], brake in [0, 1]. Call
     * once per rendered frame after adding the wheels at assembly time.
     */
    SetInput(throttle: number, steer: number, brake: number): LuaMultiReturn<[undefined]>
    /** Peak drive force per driven wheel (N) and max steering lock (degrees). */
    SetMaxDriveForce(force: number): LuaMultiReturn<[undefined]>
    /** Return max drive force. */
    GetMaxDriveForce(): number
    /** Set maximum steering angle in degrees. */
    SetMaxSteerAngle(degrees: number): LuaMultiReturn<[undefined]>
    /** Return maximum steering angle in degrees. */
    GetMaxSteerAngle(): number
    /**
     * Speed-sensitive steering falloff (per m/s): the effective steer angle is
     * maxSteerAngle / (1 + |forwardSpeed| * falloff) — full lock when parking, less at
     * speed so a fast turn stays an arc instead of a slide. 0 disables, default 0.08.
     */
    SetSteerSpeedFalloff(perMs: number): LuaMultiReturn<[undefined]>
    /** Return steer speed falloff. */
    GetSteerSpeedFalloff(): number
    /**
     * Top speed (m/s): drive force fades linearly to zero as forward speed approaches it;
     * braking by opposite throttle keeps full authority. 0 = unlimited (default), but with
     * no aerodynamic drag a constant drive force pushes even a bulldozer to highway speed. A
     * deliberately low cap is part of a heavy machine's handling model.
     */
    SetMaxSpeed(metersPerSecond: number): LuaMultiReturn<[undefined]>
    /** Return max speed. */
    GetMaxSpeed(): number
    /** Tyre grip: lateral slip is cancelled up to this fraction per step (0-1). Lower drifts. */
    SetGrip(grip: number): LuaMultiReturn<[undefined]>
    /** Return grip. */
    GetGrip(): number
    /**
     * Rolling resistance on coasting wheels: this fraction of the roll speed is cancelled
     * per step (default 0.02 ≈ 1.2/s at 60 Hz — what stops an idle car). Aircraft landing
     * gear must set it much lower or the takeoff roll saturates at walking pace: 0.02
     * per step on free-rolling gear eats a fighter's entire thrust by ~6 m/s (measured).
     */
    SetRollingResistance(perStep: number): LuaMultiReturn<[undefined]>
    /** Return rolling resistance. */
    GetRollingResistance(): number
    /** Ground speed along the chassis forward axis, m/s (telemetry). */
    GetForwardSpeed(): number
    /**
     * Per-wheel suspension state, refreshed every solver step. What wheel VISUALS need:
     * the wheel centre sits (restLength - compression) below the attach point.
     */
    GetWheelCompression(index: number): number
    /** Return true if the wheel suspension ray is supported. */
    IsWheelGrounded(index: number): boolean
    /**
     * Tank-style differential steering for tracked vehicles. Steer input scales the drive
     * force per side instead of yawing wheels: full steer with zero throttle pivots in
     * place. Front-wheel yaw steering is hopeless on a six-wheel tracked layout — the four
     * straight wheels' lateral grip simply out-votes it.
     */
    SetSkidSteer(enable: boolean): LuaMultiReturn<[undefined]>
    /** Return true if differential skid steering is enabled. */
    IsSkidSteer(): boolean
    /**
     * Per-wheel steering authority in [-1, 1]; negative counter-steers (forklift rear
     * axle). AddWheel's bool is shorthand for 1 or 0.
     */
    SetWheelSteerFactor(index: number, factor: number): LuaMultiReturn<[undefined]>
    /** Return wheel steer factor. */
    GetWheelSteerFactor(index: number): number
    /**
     * World-space ground contact of the wheel's ray (valid while grounded). Wheel visuals
     * that sit radius above this point kiss the ground at ANY body roll or pitch.
     */
    GetWheelContactPoint(index: number): Vector3
    /** Last solver-step steer angle in degrees for this wheel (0 if skid-steering). */
    GetWheelSteerAngle(index: number): number
  }
  const VoxelVehicle: {}
}
