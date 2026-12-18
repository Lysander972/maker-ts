import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Physics/CollisionShape
// --- ShapeType enum values
// ---@alias ShapeType integer
// ---@type ShapeType
// ---@type ShapeType
// ---@type ShapeType
// ---@type ShapeType
// ---@type ShapeType
// ---@type ShapeType
// ---@type ShapeType
// ---@type ShapeType
// ---@type ShapeType
// ---@class CollisionShape : Component
// ---@overload fun(): CollisionShape
// ---@field physicsWorld PhysicsWorld
// ---@field shapeType ShapeType
// ---@field size Vector3
// ---@field position Vector3
// ---@field rotation Quaternion
// ---@field margin number
// ---@field model Model
// ---@field lodLevel integer
// ---@field worldBoundingBox BoundingBox
// ---@field modelAttr ResourceRef
// ---@return CollisionShape
// ---@param size Vector3
// ---@param position? Vector3
// ---@param rotation? Quaternion
// ---@return nil
// ---@param diameter number
// ---@param position? Vector3
// ---@param rotation? Quaternion
// ---@return nil
// ---@param position? Vector3
// ---@param rotation? Quaternion
// ---@return nil
// ---@param diameter number
// ---@param height number
// ---@param position? Vector3
// ---@param rotation? Quaternion
// ---@return nil
// ---@param diameter number
// ---@param height number
// ---@param position? Vector3
// ---@param rotation? Quaternion
// ---@return nil
// ---@param diameter number
// ---@param height number
// ---@param position? Vector3
// ---@param rotation? Quaternion
// ---@return nil
// ---@param model Model
// ---@param lodLevel? integer
// ---@param scale? Vector3
// ---@param position? Vector3
// ---@param rotation? Quaternion
// ---@return nil
// ---@param custom CustomGeometry
// ---@param scale? Vector3
// ---@param position? Vector3
// ---@param rotation? Quaternion
// ---@return nil
// ---@param model Model
// ---@param lodLevel? integer
// ---@param scale? Vector3
// ---@param position? Vector3
// ---@param rotation? Quaternion
// ---@return nil
// ---@param custom CustomGeometry
// ---@param scale? Vector3
// ---@param position? Vector3
// ---@param rotation? Quaternion
// ---@return nil
// ---@param lodLevel? integer
// ---@return nil
// ---@param type ShapeType
// ---@return nil
// ---@param size Vector3
// ---@return nil
// ---@param position Vector3
// ---@return nil
// ---@param rotation Quaternion
// ---@return nil
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@return nil
// ---@param margin number
// ---@return nil
// ---@param model Model
// ---@return nil
// ---@param lodLevel integer
// ---@return nil
// ---@return PhysicsWorld
// ---@return ShapeType
// ---@return Vector3
// ---@return Vector3
// ---@return Quaternion
// ---@return number
// ---@return Model
// ---@return integer
// ---@return BoundingBox
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'ShapeType',
      documentation: 'ShapeType enum values',
      invocation: 'global',
      declaration: 'ShapeType integer',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'SHAPE_BOX',
      documentation: '',
      invocation: 'global',
      declaration: 'SHAPE_BOX = 0',
      annotations: ['@type ShapeType'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'SHAPE_SPHERE',
      documentation: '',
      invocation: 'global',
      declaration: 'SHAPE_SPHERE = SHAPE_SPHERE',
      annotations: ['@type ShapeType'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'SHAPE_STATICPLANE',
      documentation: '',
      invocation: 'global',
      declaration: 'SHAPE_STATICPLANE = SHAPE_STATICPLANE',
      annotations: ['@type ShapeType'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 15,
      kind: 'value',
      owner: '',
      name: 'SHAPE_CYLINDER',
      documentation: '',
      invocation: 'global',
      declaration: 'SHAPE_CYLINDER = SHAPE_CYLINDER',
      annotations: ['@type ShapeType'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'SHAPE_CAPSULE',
      documentation: '',
      invocation: 'global',
      declaration: 'SHAPE_CAPSULE = SHAPE_CAPSULE',
      annotations: ['@type ShapeType'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'SHAPE_CONE',
      documentation: '',
      invocation: 'global',
      declaration: 'SHAPE_CONE = SHAPE_CONE',
      annotations: ['@type ShapeType'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'SHAPE_TRIANGLEMESH',
      documentation: '',
      invocation: 'global',
      declaration: 'SHAPE_TRIANGLEMESH = SHAPE_TRIANGLEMESH',
      annotations: ['@type ShapeType'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 23,
      kind: 'value',
      owner: '',
      name: 'SHAPE_CONVEXHULL',
      documentation: '',
      invocation: 'global',
      declaration: 'SHAPE_CONVEXHULL = SHAPE_CONVEXHULL',
      annotations: ['@type ShapeType'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 25,
      kind: 'value',
      owner: '',
      name: 'SHAPE_TERRAIN',
      documentation: '',
      invocation: 'global',
      declaration: 'SHAPE_TERRAIN = SHAPE_TERRAIN',
      annotations: ['@type ShapeType'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 27,
      kind: 'class',
      owner: '',
      name: 'CollisionShape',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionShape : Component',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 29,
      kind: 'field',
      owner: 'CollisionShape',
      name: 'physicsWorld',
      documentation: '',
      invocation: 'instance',
      declaration: 'physicsWorld PhysicsWorld',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 30,
      kind: 'field',
      owner: 'CollisionShape',
      name: 'shapeType',
      documentation: '',
      invocation: 'instance',
      declaration: 'shapeType ShapeType',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 31,
      kind: 'field',
      owner: 'CollisionShape',
      name: 'size',
      documentation: '',
      invocation: 'instance',
      declaration: 'size Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 32,
      kind: 'field',
      owner: 'CollisionShape',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 33,
      kind: 'field',
      owner: 'CollisionShape',
      name: 'rotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 34,
      kind: 'field',
      owner: 'CollisionShape',
      name: 'margin',
      documentation: '',
      invocation: 'instance',
      declaration: 'margin number',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 35,
      kind: 'field',
      owner: 'CollisionShape',
      name: 'model',
      documentation: '',
      invocation: 'instance',
      declaration: 'model Model',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 36,
      kind: 'field',
      owner: 'CollisionShape',
      name: 'lodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'lodLevel integer',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 37,
      kind: 'field',
      owner: 'CollisionShape',
      name: 'worldBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldBoundingBox BoundingBox',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 38,
      kind: 'field',
      owner: 'CollisionShape',
      name: 'modelAttr',
      documentation: '',
      invocation: 'instance',
      declaration: 'modelAttr ResourceRef',
      annotations: [],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 39,
      kind: 'value',
      owner: '',
      name: 'CollisionShape',
      documentation: '',
      invocation: 'global',
      declaration: 'CollisionShape = {}',
      annotations: ['@overload fun(): CollisionShape'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 42,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'CollisionShape.new() end',
      annotations: ['@return CollisionShape'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 48,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetBox(size, position, rotation) end',
      annotations: [
        '@param size Vector3',
        '@param position? Vector3',
        '@param rotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 54,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetSphere',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetSphere(diameter, position, rotation) end',
      annotations: [
        '@param diameter number',
        '@param position? Vector3',
        '@param rotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 59,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetStaticPlane',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetStaticPlane(position, rotation) end',
      annotations: ['@param position? Vector3', '@param rotation? Quaternion', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 66,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetCylinder',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetCylinder(diameter, height, position, rotation) end',
      annotations: [
        '@param diameter number',
        '@param height number',
        '@param position? Vector3',
        '@param rotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 73,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetCapsule',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetCapsule(diameter, height, position, rotation) end',
      annotations: [
        '@param diameter number',
        '@param height number',
        '@param position? Vector3',
        '@param rotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 80,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetCone',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetCone(diameter, height, position, rotation) end',
      annotations: [
        '@param diameter number',
        '@param height number',
        '@param position? Vector3',
        '@param rotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 88,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetTriangleMesh',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetTriangleMesh(model, lodLevel, scale, position, rotation) end',
      annotations: [
        '@param model Model',
        '@param lodLevel? integer',
        '@param scale? Vector3',
        '@param position? Vector3',
        '@param rotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 95,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetCustomTriangleMesh',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetCustomTriangleMesh(custom, scale, position, rotation) end',
      annotations: [
        '@param custom CustomGeometry',
        '@param scale? Vector3',
        '@param position? Vector3',
        '@param rotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 103,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetConvexHull',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetConvexHull(model, lodLevel, scale, position, rotation) end',
      annotations: [
        '@param model Model',
        '@param lodLevel? integer',
        '@param scale? Vector3',
        '@param position? Vector3',
        '@param rotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 110,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetCustomConvexHull',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetCustomConvexHull(custom, scale, position, rotation) end',
      annotations: [
        '@param custom CustomGeometry',
        '@param scale? Vector3',
        '@param position? Vector3',
        '@param rotation? Quaternion',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 114,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetTerrain',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetTerrain(lodLevel) end',
      annotations: ['@param lodLevel? integer', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 118,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetShapeType',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetShapeType(type) end',
      annotations: ['@param type ShapeType', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 122,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetSize(size) end',
      annotations: ['@param size Vector3', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 126,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetPosition(position) end',
      annotations: ['@param position Vector3', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 130,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetRotation(rotation) end',
      annotations: ['@param rotation Quaternion', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 135,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetTransform(position, rotation) end',
      annotations: ['@param position Vector3', '@param rotation Quaternion', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 139,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetMargin',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetMargin(margin) end',
      annotations: ['@param margin number', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 143,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetModel',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetModel(model) end',
      annotations: ['@param model Model', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 147,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'SetLodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:SetLodLevel(lodLevel) end',
      annotations: ['@param lodLevel integer', '@return nil'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 150,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'GetPhysicsWorld',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:GetPhysicsWorld() end',
      annotations: ['@return PhysicsWorld'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 153,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'GetShapeType',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:GetShapeType() end',
      annotations: ['@return ShapeType'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 156,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'GetSize',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:GetSize() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 159,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'GetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:GetPosition() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 162,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'GetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:GetRotation() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 165,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'GetMargin',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:GetMargin() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 168,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'GetModel',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:GetModel() end',
      annotations: ['@return Model'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 171,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'GetLodLevel',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:GetLodLevel() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/CollisionShape.d.lua',
      line: 174,
      kind: 'function',
      owner: 'CollisionShape',
      name: 'GetWorldBoundingBox',
      documentation: '',
      invocation: 'instance',
      declaration: 'CollisionShape:GetWorldBoundingBox() end',
      annotations: ['@return BoundingBox'],
    },
  ]
}
