import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/Node
// --- CreateMode enum values
// ---@alias CreateMode integer
// ---@type CreateMode
// ---@type CreateMode
// --- TransformSpace enum values
// ---@alias TransformSpace integer
// ---@type TransformSpace
// ---@type TransformSpace
// ---@type TransformSpace
// ---@class Node : Animatable
// ---@overload fun(): Node
// ---@field ID integer
// ---@field replicated boolean
// ---@field name string
// ---@field nameHash StringHash|string
// ---@field parent Node
// ---@field scene Scene
// ---@field enabled boolean
// ---@field enabledSelf boolean
// ---@field owner Connection
// ---@field position Vector3
// ---@field position2D Vector2
// ---@field rotation Quaternion
// ---@field rotation2D number
// ---@field direction Vector3
// ---@field up Vector3
// ---@field right Vector3
// ---@field scale Vector3
// ---@field scale2D Vector2
// ---@field transform Matrix3x4
// ---@field worldPosition Vector3
// ---@field worldPosition2D Vector2
// ---@field worldRotation Quaternion
// ---@field worldRotation2D number
// ---@field worldDirection Vector3
// ---@field worldUp Vector3
// ---@field worldRight Vector3
// ---@field worldScale Vector3
// ---@field signedWorldScale Vector3
// ---@field worldScale2D Vector2
// ---@field worldTransform Matrix3x4
// ---@field dirty boolean
// ---@field numChildren integer
// ---@field numComponents integer
// ---@field numNetworkComponents integer
// ---@field CreateComponent __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT
// ---@field GetOrCreateComponent __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT
// ---@field GetComponent __union_func__type_str__recursive_bool_opt__ret_ComponentT
// ---@field GetParentComponent __union_func__type_str__recursive_bool_opt__ret_ComponentT
// ---@field GetComponents __union_func__type_str__recursive_bool_opt__ret_ComponentT_arr
// ---@return Node
// ---@param dest File
// ---@param indentation? string
// ---@return boolean
// ---@param dest File
// ---@param indentation? string
// ---@return boolean
// ---@param name string
// ---@return nil
// ---@param tag string
// ---@return nil
// ---@param tags string
// ---@param separator string
// ---@return nil
// ---@param tag string
// ---@return boolean
// ---@return nil
// ---@param position Vector3
// ---@return nil
// ---@param position Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@param rotation Quaternion
// ---@return nil
// ---@param rotation number
// ---@return nil
// ---@param direction Vector3
// ---@return nil
// ---@param scale number
// ---@return nil
// ---@param scale Vector3
// ---@return nil
// ---@param scale Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@return nil
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@param scale Vector3
// ---@return nil
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@param scale number
// ---@return nil
// ---@param transform Matrix3x4
// ---@return nil
// ---@param position Vector2
// ---@param rotation number
// ---@return nil
// ---@param position Vector2
// ---@param rotation number
// ---@param scale Vector2
// ---@return nil
// ---@param position Vector2
// ---@param rotation number
// ---@param scale number
// ---@return nil
// ---@param position Vector3
// ---@return nil
// ---@param position Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@param rotation Quaternion
// ---@return nil
// ---@param rotation number
// ---@return nil
// ---@param direction Vector3
// ---@return nil
// ---@param scale number
// ---@return nil
// ---@param scale Vector3
// ---@return nil
// ---@param scale Vector2
// ---@return nil
// ---@param x number
// ---@param y number
// ---@return nil
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@return nil
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@param scale Vector3
// ---@return nil
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@param scale number
// ---@return nil
// ---@param position Vector2
// ---@param rotation number
// ---@return nil
// ---@param position Vector2
// ---@param rotation number
// ---@param scale Vector2
// ---@return nil
// ---@param position Vector2
// ---@param rotation number
// ---@param scale number
// ---@return nil
// ---@param delta Vector3
// ---@param space? TransformSpace
// ---@return nil
// ---@param delta Vector2
// ---@param space? TransformSpace
// ---@return nil
// ---@param delta Quaternion
// ---@param space? TransformSpace
// ---@return nil
// ---@param delta number
// ---@param space? TransformSpace
// ---@return nil
// ---@param point Vector3
// ---@param delta Quaternion
// ---@param space? TransformSpace
// ---@return nil
// ---@param point Vector2
// ---@param delta number
// ---@param space? TransformSpace
// ---@return nil
// ---@param angle number
// ---@param space? TransformSpace
// ---@return nil
// ---@param angle number
// ---@param space? TransformSpace
// ---@return nil
// ---@param angle number
// ---@param space? TransformSpace
// ---@return nil
// ---@param target Vector3
// ---@param upAxis? Vector3
// ---@param space? TransformSpace
// ---@return boolean
// ---@param scale number
// ---@return nil
// ---@param scale Vector3
// ---@return nil
// ---@param scale Vector2
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param owner Connection
// ---@return nil
// ---@return nil
// ---@param name? string
// ---@param mode? CreateMode
// ---@param id? integer
// ---@param temporary? boolean
// ---@return Node
// ---@param id integer
// ---@param mode CreateMode
// ---@param temporary? boolean
// ---@return Node
// ---@param name? string
// ---@param mode? CreateMode
// ---@param id? integer
// ---@return Node
// ---@param node Node
// ---@param index? integer
// ---@return nil
// ---@param node Node
// ---@return nil
// ---@return nil
// ---@param removeReplicated boolean
// ---@param removeLocal boolean
// ---@param recursive boolean
// ---@return nil
// ---@param component Component
// ---@return nil
// ---@param type StringHash|string
// ---@return nil
// ---@param type string
// ---@return nil
// ---@param removeReplicated boolean
// ---@param removeLocal boolean
// ---@return nil
// ---@param type string
// ---@return nil
// ---@return nil
// ---@param component Component
// ---@param index integer
// ---@return nil
// ---@param mode? CreateMode
// ---@return Node
// ---@return nil
// ---@return nil
// ---@param parent Node
// ---@return nil
// ---@param key StringHash|string
// ---@param value VariantInput
// ---@return nil
// ---@param key string
// ---@param value VariantInput
// ---@return nil
// ---@param component Component
// ---@return nil
// ---@param component Component
// ---@return nil
// ---@param component Component
// ---@param id? integer
// ---@return Component
// ---@param component Component
// ---@param mode CreateMode
// ---@param id? integer
// ---@return Component
// ---@param scriptObjectType string
// ---@return LuaScriptObject?
// ---@param fileName string
// ---@param scriptObjectType string
// ---@return LuaScriptObject?
// ---@return LuaScriptObject?
// ---@param scriptObjectType string
// ---@return LuaScriptObject?
// ---@return integer
// ---@return boolean
// ---@return string
// ---@return StringHash|string
// ---@return Node
// ---@return Scene
// ---@param node Node
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return Connection
// ---@return Vector3
// ---@return Vector2
// ---@return Quaternion
// ---@return number
// ---@return Vector3
// ---@return Vector3
// ---@return Vector3
// ---@return Vector3
// ---@return Vector2
// ---@return Matrix3x4
// ---@return Vector3
// ---@return Vector2
// ---@return Quaternion
// ---@return number
// ---@return Vector3
// ---@return Vector3
// ---@return Vector3
// ---@return Vector3
// ---@return Vector3
// ---@return Vector2
// ---@return Matrix3x4
// ---@param position Vector3
// ---@return Vector3
// ---@param vector Vector4
// ---@return Vector3
// ---@param vector Vector2
// ---@return Vector2
// ---@param position Vector3
// ---@return Vector3
// ---@param vector Vector4
// ---@return Vector3
// ---@param vector Vector2
// ---@return Vector2
// ---@return boolean
// ---@param recursive? boolean
// ---@return integer
// ---@param name string
// ---@param recursive? boolean
// ---@return Node
// ---@param nameHash StringHash|string
// ---@param recursive? boolean
// ---@return Node
// ---@param index integer
// ---@return Node
// ---@return integer
// ---@return integer
// ---@param type StringHash|string
// ---@return boolean
// ---@param type string
// ---@return boolean
// ---@param key StringHash|string
// ---@return Variant
// ---@param key string
// ---@return Variant
// ---@return VariantMap
// ---@param recursive? boolean
// ---@return Node[]
// ---@param type string
// ---@param recursive? boolean
// ---@return Node[]
// ---@param source XMLElement
// ---@return boolean
// ---@param source XMLElement
// ---@param resolver SceneResolver
// ---@param loadChildren? boolean
// ---@param rewriteIDs? boolean
// ---@param mode? CreateMode
// ---@return boolean
// ---@param source JSONValue
// ---@return boolean
// ---@param source JSONValue
// ---@param resolver SceneResolver
// ---@param loadChildren? boolean
// ---@param rewriteIDs? boolean
// ---@param mode? CreateMode
// ---@return boolean
// ---@param source Deserializer
// ---@param resolver SceneResolver
// ---@param loadChildren? boolean
// ---@param rewriteIDs? boolean
// ---@param mode? CreateMode
// ---@return boolean
// ---@param component Component
// ---@param id integer
// ---@param mode CreateMode
// ---@return nil
// ---@param tag string
// ---@return boolean
// ---@return StringVector
// ---@param tag string
// ---@param recursive? boolean
// ---@return Node[]
// ---@param tag string
// ---@param recursive? boolean
// ---@return Node[]
// ---@param id integer
// ---@return nil
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Node.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'CreateMode',
      documentation: 'CreateMode enum values',
      invocation: 'global',
      declaration: 'CreateMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'REPLICATED',
      documentation: '',
      invocation: 'global',
      declaration: 'REPLICATED = 0',
      annotations: ['@type CreateMode'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'LOCAL',
      documentation: '',
      invocation: 'global',
      declaration: 'LOCAL = 1',
      annotations: ['@type CreateMode'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 14,
      kind: 'alias',
      owner: '',
      name: 'TransformSpace',
      documentation: 'TransformSpace enum values',
      invocation: 'global',
      declaration: 'TransformSpace integer',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 17,
      kind: 'value',
      owner: '',
      name: 'TS_LOCAL',
      documentation: '',
      invocation: 'global',
      declaration: 'TS_LOCAL = 0',
      annotations: ['@type TransformSpace'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 19,
      kind: 'value',
      owner: '',
      name: 'TS_PARENT',
      documentation: '',
      invocation: 'global',
      declaration: 'TS_PARENT = TS_PARENT',
      annotations: ['@type TransformSpace'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 21,
      kind: 'value',
      owner: '',
      name: 'TS_WORLD',
      documentation: '',
      invocation: 'global',
      declaration: 'TS_WORLD = TS_WORLD',
      annotations: ['@type TransformSpace'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 23,
      kind: 'class',
      owner: '',
      name: 'Node',
      documentation: '',
      invocation: 'global',
      declaration: 'Node : Animatable',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 25,
      kind: 'field',
      owner: 'Node',
      name: 'ID',
      documentation: '',
      invocation: 'instance',
      declaration: 'ID integer',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 26,
      kind: 'field',
      owner: 'Node',
      name: 'replicated',
      documentation: '',
      invocation: 'instance',
      declaration: 'replicated boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 27,
      kind: 'field',
      owner: 'Node',
      name: 'name',
      documentation: '',
      invocation: 'instance',
      declaration: 'name string',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 28,
      kind: 'field',
      owner: 'Node',
      name: 'nameHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'nameHash StringHash|string',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 29,
      kind: 'field',
      owner: 'Node',
      name: 'parent',
      documentation: '',
      invocation: 'instance',
      declaration: 'parent Node',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 30,
      kind: 'field',
      owner: 'Node',
      name: 'scene',
      documentation: '',
      invocation: 'instance',
      declaration: 'scene Scene',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 31,
      kind: 'field',
      owner: 'Node',
      name: 'enabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 32,
      kind: 'field',
      owner: 'Node',
      name: 'enabledSelf',
      documentation: '',
      invocation: 'instance',
      declaration: 'enabledSelf boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 33,
      kind: 'field',
      owner: 'Node',
      name: 'owner',
      documentation: '',
      invocation: 'instance',
      declaration: 'owner Connection',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 34,
      kind: 'field',
      owner: 'Node',
      name: 'position',
      documentation: '',
      invocation: 'instance',
      declaration: 'position Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 35,
      kind: 'field',
      owner: 'Node',
      name: 'position2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'position2D Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 36,
      kind: 'field',
      owner: 'Node',
      name: 'rotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 37,
      kind: 'field',
      owner: 'Node',
      name: 'rotation2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'rotation2D number',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 38,
      kind: 'field',
      owner: 'Node',
      name: 'direction',
      documentation: '',
      invocation: 'instance',
      declaration: 'direction Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 39,
      kind: 'field',
      owner: 'Node',
      name: 'up',
      documentation: '',
      invocation: 'instance',
      declaration: 'up Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 40,
      kind: 'field',
      owner: 'Node',
      name: 'right',
      documentation: '',
      invocation: 'instance',
      declaration: 'right Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 41,
      kind: 'field',
      owner: 'Node',
      name: 'scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'scale Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 42,
      kind: 'field',
      owner: 'Node',
      name: 'scale2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'scale2D Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 43,
      kind: 'field',
      owner: 'Node',
      name: 'transform',
      documentation: '',
      invocation: 'instance',
      declaration: 'transform Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 44,
      kind: 'field',
      owner: 'Node',
      name: 'worldPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldPosition Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 45,
      kind: 'field',
      owner: 'Node',
      name: 'worldPosition2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldPosition2D Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 46,
      kind: 'field',
      owner: 'Node',
      name: 'worldRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldRotation Quaternion',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 47,
      kind: 'field',
      owner: 'Node',
      name: 'worldRotation2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldRotation2D number',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 48,
      kind: 'field',
      owner: 'Node',
      name: 'worldDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldDirection Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 49,
      kind: 'field',
      owner: 'Node',
      name: 'worldUp',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldUp Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 50,
      kind: 'field',
      owner: 'Node',
      name: 'worldRight',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldRight Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 51,
      kind: 'field',
      owner: 'Node',
      name: 'worldScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldScale Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 52,
      kind: 'field',
      owner: 'Node',
      name: 'signedWorldScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'signedWorldScale Vector3',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 53,
      kind: 'field',
      owner: 'Node',
      name: 'worldScale2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldScale2D Vector2',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 54,
      kind: 'field',
      owner: 'Node',
      name: 'worldTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'worldTransform Matrix3x4',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 55,
      kind: 'field',
      owner: 'Node',
      name: 'dirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'dirty boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 56,
      kind: 'field',
      owner: 'Node',
      name: 'numChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'numChildren integer',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 57,
      kind: 'field',
      owner: 'Node',
      name: 'numComponents',
      documentation: '',
      invocation: 'instance',
      declaration: 'numComponents integer',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 58,
      kind: 'field',
      owner: 'Node',
      name: 'numNetworkComponents',
      documentation: '',
      invocation: 'instance',
      declaration: 'numNetworkComponents integer',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 59,
      kind: 'field',
      owner: 'Node',
      name: 'CreateComponent',
      documentation: '',
      invocation: 'instance',
      declaration:
        'CreateComponent __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 60,
      kind: 'field',
      owner: 'Node',
      name: 'GetOrCreateComponent',
      documentation: '',
      invocation: 'instance',
      declaration:
        'GetOrCreateComponent __union_func__type_str__mode_CreateMode_opt__id_int_opt__ret_ComponentT',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 61,
      kind: 'field',
      owner: 'Node',
      name: 'GetComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetComponent __union_func__type_str__recursive_bool_opt__ret_ComponentT',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 62,
      kind: 'field',
      owner: 'Node',
      name: 'GetParentComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetParentComponent __union_func__type_str__recursive_bool_opt__ret_ComponentT',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 63,
      kind: 'field',
      owner: 'Node',
      name: 'GetComponents',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetComponents __union_func__type_str__recursive_bool_opt__ret_ComponentT_arr',
      annotations: [],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 64,
      kind: 'value',
      owner: '',
      name: 'Node',
      documentation: '',
      invocation: 'global',
      declaration: 'Node = {}',
      annotations: ['@overload fun(): Node'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Node',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Node.new() end',
      annotations: ['@return Node'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Node',
      name: 'SaveXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SaveXML(dest, indentation) end',
      annotations: ['@param dest File', '@param indentation? string', '@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 77,
      kind: 'function',
      owner: 'Node',
      name: 'SaveJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SaveJSON(dest, indentation) end',
      annotations: ['@param dest File', '@param indentation? string', '@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 81,
      kind: 'function',
      owner: 'Node',
      name: 'SetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetName(name) end',
      annotations: ['@param name string', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 85,
      kind: 'function',
      owner: 'Node',
      name: 'AddTag',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:AddTag(tag) end',
      annotations: ['@param tag string', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 90,
      kind: 'function',
      owner: 'Node',
      name: 'AddTags',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:AddTags(tags, separator) end',
      annotations: ['@param tags string', '@param separator string', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 94,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveTag',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveTag(tag) end',
      annotations: ['@param tag string', '@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 97,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveAllTags',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveAllTags() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 101,
      kind: 'function',
      owner: 'Node',
      name: 'SetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetPosition(position) end',
      annotations: ['@param position Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 105,
      kind: 'function',
      owner: 'Node',
      name: 'SetPosition2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetPosition2D(position) end',
      annotations: ['@param position Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 110,
      kind: 'function',
      owner: 'Node',
      name: 'SetPosition2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetPosition2D(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 114,
      kind: 'function',
      owner: 'Node',
      name: 'SetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetRotation(rotation) end',
      annotations: ['@param rotation Quaternion', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 118,
      kind: 'function',
      owner: 'Node',
      name: 'SetRotation2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetRotation2D(rotation) end',
      annotations: ['@param rotation number', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 122,
      kind: 'function',
      owner: 'Node',
      name: 'SetDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetDirection(direction) end',
      annotations: ['@param direction Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 126,
      kind: 'function',
      owner: 'Node',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetScale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 130,
      kind: 'function',
      owner: 'Node',
      name: 'SetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetScale(scale) end',
      annotations: ['@param scale Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 134,
      kind: 'function',
      owner: 'Node',
      name: 'SetScale2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetScale2D(scale) end',
      annotations: ['@param scale Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 139,
      kind: 'function',
      owner: 'Node',
      name: 'SetScale2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetScale2D(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 144,
      kind: 'function',
      owner: 'Node',
      name: 'SetTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetTransform(position, rotation) end',
      annotations: ['@param position Vector3', '@param rotation Quaternion', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 150,
      kind: 'function',
      owner: 'Node',
      name: 'SetTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetTransform(position, rotation, scale) end',
      annotations: [
        '@param position Vector3',
        '@param rotation Quaternion',
        '@param scale Vector3',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 156,
      kind: 'function',
      owner: 'Node',
      name: 'SetTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetTransform(position, rotation, scale) end',
      annotations: [
        '@param position Vector3',
        '@param rotation Quaternion',
        '@param scale number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 160,
      kind: 'function',
      owner: 'Node',
      name: 'SetTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetTransform(transform) end',
      annotations: ['@param transform Matrix3x4', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 165,
      kind: 'function',
      owner: 'Node',
      name: 'SetTransform2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetTransform2D(position, rotation) end',
      annotations: ['@param position Vector2', '@param rotation number', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 171,
      kind: 'function',
      owner: 'Node',
      name: 'SetTransform2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetTransform2D(position, rotation, scale) end',
      annotations: [
        '@param position Vector2',
        '@param rotation number',
        '@param scale Vector2',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 177,
      kind: 'function',
      owner: 'Node',
      name: 'SetTransform2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetTransform2D(position, rotation, scale) end',
      annotations: [
        '@param position Vector2',
        '@param rotation number',
        '@param scale number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 181,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldPosition(position) end',
      annotations: ['@param position Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 185,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldPosition2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldPosition2D(position) end',
      annotations: ['@param position Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 190,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldPosition2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldPosition2D(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 194,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldRotation(rotation) end',
      annotations: ['@param rotation Quaternion', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 198,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldRotation2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldRotation2D(rotation) end',
      annotations: ['@param rotation number', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 202,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldDirection(direction) end',
      annotations: ['@param direction Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 206,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldScale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 210,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldScale(scale) end',
      annotations: ['@param scale Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 214,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldScale2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldScale2D(scale) end',
      annotations: ['@param scale Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 219,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldScale2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldScale2D(x, y) end',
      annotations: ['@param x number', '@param y number', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 224,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldTransform(position, rotation) end',
      annotations: ['@param position Vector3', '@param rotation Quaternion', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 230,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldTransform(position, rotation, scale) end',
      annotations: [
        '@param position Vector3',
        '@param rotation Quaternion',
        '@param scale Vector3',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 236,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldTransform(position, rotation, scale) end',
      annotations: [
        '@param position Vector3',
        '@param rotation Quaternion',
        '@param scale number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 241,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldTransform2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldTransform2D(position, rotation) end',
      annotations: ['@param position Vector2', '@param rotation number', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 247,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldTransform2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldTransform2D(position, rotation, scale) end',
      annotations: [
        '@param position Vector2',
        '@param rotation number',
        '@param scale Vector2',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 253,
      kind: 'function',
      owner: 'Node',
      name: 'SetWorldTransform2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetWorldTransform2D(position, rotation, scale) end',
      annotations: [
        '@param position Vector2',
        '@param rotation number',
        '@param scale number',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 258,
      kind: 'function',
      owner: 'Node',
      name: 'Translate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Translate(delta, space) end',
      annotations: ['@param delta Vector3', '@param space? TransformSpace', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 263,
      kind: 'function',
      owner: 'Node',
      name: 'Translate2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Translate2D(delta, space) end',
      annotations: ['@param delta Vector2', '@param space? TransformSpace', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 268,
      kind: 'function',
      owner: 'Node',
      name: 'Rotate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Rotate(delta, space) end',
      annotations: ['@param delta Quaternion', '@param space? TransformSpace', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 273,
      kind: 'function',
      owner: 'Node',
      name: 'Rotate2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Rotate2D(delta, space) end',
      annotations: ['@param delta number', '@param space? TransformSpace', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 279,
      kind: 'function',
      owner: 'Node',
      name: 'RotateAround',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RotateAround(point, delta, space) end',
      annotations: [
        '@param point Vector3',
        '@param delta Quaternion',
        '@param space? TransformSpace',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 285,
      kind: 'function',
      owner: 'Node',
      name: 'RotateAround2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RotateAround2D(point, delta, space) end',
      annotations: [
        '@param point Vector2',
        '@param delta number',
        '@param space? TransformSpace',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 290,
      kind: 'function',
      owner: 'Node',
      name: 'Pitch',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Pitch(angle, space) end',
      annotations: ['@param angle number', '@param space? TransformSpace', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 295,
      kind: 'function',
      owner: 'Node',
      name: 'Yaw',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Yaw(angle, space) end',
      annotations: ['@param angle number', '@param space? TransformSpace', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 300,
      kind: 'function',
      owner: 'Node',
      name: 'Roll',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Roll(angle, space) end',
      annotations: ['@param angle number', '@param space? TransformSpace', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 306,
      kind: 'function',
      owner: 'Node',
      name: 'LookAt',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:LookAt(target, upAxis, space) end',
      annotations: [
        '@param target Vector3',
        '@param upAxis? Vector3',
        '@param space? TransformSpace',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 310,
      kind: 'function',
      owner: 'Node',
      name: 'Scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Scale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 314,
      kind: 'function',
      owner: 'Node',
      name: 'Scale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Scale(scale) end',
      annotations: ['@param scale Vector3', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 318,
      kind: 'function',
      owner: 'Node',
      name: 'Scale2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Scale2D(scale) end',
      annotations: ['@param scale Vector2', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 322,
      kind: 'function',
      owner: 'Node',
      name: 'SetEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 326,
      kind: 'function',
      owner: 'Node',
      name: 'SetDeepEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetDeepEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 329,
      kind: 'function',
      owner: 'Node',
      name: 'ResetDeepEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:ResetDeepEnabled() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 333,
      kind: 'function',
      owner: 'Node',
      name: 'SetEnabledRecursive',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetEnabledRecursive(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 337,
      kind: 'function',
      owner: 'Node',
      name: 'SetOwner',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetOwner(owner) end',
      annotations: ['@param owner Connection', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 340,
      kind: 'function',
      owner: 'Node',
      name: 'MarkDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:MarkDirty() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 347,
      kind: 'function',
      owner: 'Node',
      name: 'CreateChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:CreateChild(name, mode, id, temporary) end',
      annotations: [
        '@param name? string',
        '@param mode? CreateMode',
        '@param id? integer',
        '@param temporary? boolean',
        '@return Node',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 353,
      kind: 'function',
      owner: 'Node',
      name: 'CreateChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:CreateChild(id, mode, temporary) end',
      annotations: [
        '@param id integer',
        '@param mode CreateMode',
        '@param temporary? boolean',
        '@return Node',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 359,
      kind: 'function',
      owner: 'Node',
      name: 'CreateTemporaryChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:CreateTemporaryChild(name, mode, id) end',
      annotations: [
        '@param name? string',
        '@param mode? CreateMode',
        '@param id? integer',
        '@return Node',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 364,
      kind: 'function',
      owner: 'Node',
      name: 'AddChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:AddChild(node, index) end',
      annotations: ['@param node Node', '@param index? integer', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 368,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveChild(node) end',
      annotations: ['@param node Node', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 371,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveAllChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveAllChildren() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 377,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveChildren(removeReplicated, removeLocal, recursive) end',
      annotations: [
        '@param removeReplicated boolean',
        '@param removeLocal boolean',
        '@param recursive boolean',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 381,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveComponent(component) end',
      annotations: ['@param component Component', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 385,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveComponent(type) end',
      annotations: ['@param type StringHash|string', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 389,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveComponent(type) end',
      annotations: ['@param type string', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 394,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveComponents',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveComponents(removeReplicated, removeLocal) end',
      annotations: ['@param removeReplicated boolean', '@param removeLocal boolean', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 398,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveComponents',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveComponents(type) end',
      annotations: ['@param type string', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 401,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveAllComponents',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveAllComponents() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 406,
      kind: 'function',
      owner: 'Node',
      name: 'ReorderComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:ReorderComponent(component, index) end',
      annotations: ['@param component Component', '@param index integer', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 410,
      kind: 'function',
      owner: 'Node',
      name: 'Clone',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Clone(mode) end',
      annotations: ['@param mode? CreateMode', '@return Node'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 413,
      kind: 'function',
      owner: 'Node',
      name: 'Remove',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Remove() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 416,
      kind: 'function',
      owner: 'Node',
      name: 'Dispose',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Dispose() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 420,
      kind: 'function',
      owner: 'Node',
      name: 'SetParent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetParent(parent) end',
      annotations: ['@param parent Node', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 425,
      kind: 'function',
      owner: 'Node',
      name: 'SetVar',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetVar(key, value) end',
      annotations: ['@param key StringHash|string', '@param value VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 430,
      kind: 'function',
      owner: 'Node',
      name: 'SetVar',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetVar(key, value) end',
      annotations: ['@param key string', '@param value VariantInput', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 434,
      kind: 'function',
      owner: 'Node',
      name: 'AddListener',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:AddListener(component) end',
      annotations: ['@param component Component', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 438,
      kind: 'function',
      owner: 'Node',
      name: 'RemoveListener',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:RemoveListener(component) end',
      annotations: ['@param component Component', '@return nil'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 443,
      kind: 'function',
      owner: 'Node',
      name: 'CloneComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:CloneComponent(component, id) end',
      annotations: ['@param component Component', '@param id? integer', '@return Component'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 449,
      kind: 'function',
      owner: 'Node',
      name: 'CloneComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:CloneComponent(component, mode, id) end',
      annotations: [
        '@param component Component',
        '@param mode CreateMode',
        '@param id? integer',
        '@return Component',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 453,
      kind: 'function',
      owner: 'Node',
      name: 'CreateScriptObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:CreateScriptObject(scriptObjectType) end',
      annotations: ['@param scriptObjectType string', '@return LuaScriptObject?'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 458,
      kind: 'function',
      owner: 'Node',
      name: 'CreateScriptObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:CreateScriptObject(fileName, scriptObjectType) end',
      annotations: [
        '@param fileName string',
        '@param scriptObjectType string',
        '@return LuaScriptObject?',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 461,
      kind: 'function',
      owner: 'Node',
      name: 'GetScriptObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetScriptObject() end',
      annotations: ['@return LuaScriptObject?'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 465,
      kind: 'function',
      owner: 'Node',
      name: 'GetScriptObject',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetScriptObject(scriptObjectType) end',
      annotations: ['@param scriptObjectType string', '@return LuaScriptObject?'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 468,
      kind: 'function',
      owner: 'Node',
      name: 'GetID',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetID() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 471,
      kind: 'function',
      owner: 'Node',
      name: 'IsReplicated',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:IsReplicated() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 474,
      kind: 'function',
      owner: 'Node',
      name: 'GetName',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 477,
      kind: 'function',
      owner: 'Node',
      name: 'GetNameHash',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetNameHash() end',
      annotations: ['@return StringHash|string'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 480,
      kind: 'function',
      owner: 'Node',
      name: 'GetParent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetParent() end',
      annotations: ['@return Node'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 483,
      kind: 'function',
      owner: 'Node',
      name: 'GetScene',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetScene() end',
      annotations: ['@return Scene'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 487,
      kind: 'function',
      owner: 'Node',
      name: 'IsChildOf',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:IsChildOf(node) end',
      annotations: ['@param node Node', '@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 490,
      kind: 'function',
      owner: 'Node',
      name: 'IsEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:IsEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 493,
      kind: 'function',
      owner: 'Node',
      name: 'IsEnabledSelf',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:IsEnabledSelf() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 496,
      kind: 'function',
      owner: 'Node',
      name: 'GetOwner',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetOwner() end',
      annotations: ['@return Connection'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 499,
      kind: 'function',
      owner: 'Node',
      name: 'GetPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetPosition() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 502,
      kind: 'function',
      owner: 'Node',
      name: 'GetPosition2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetPosition2D() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 505,
      kind: 'function',
      owner: 'Node',
      name: 'GetRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetRotation() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 508,
      kind: 'function',
      owner: 'Node',
      name: 'GetRotation2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetRotation2D() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 511,
      kind: 'function',
      owner: 'Node',
      name: 'GetDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetDirection() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 514,
      kind: 'function',
      owner: 'Node',
      name: 'GetUp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetUp() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 517,
      kind: 'function',
      owner: 'Node',
      name: 'GetRight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetRight() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 520,
      kind: 'function',
      owner: 'Node',
      name: 'GetScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetScale() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 523,
      kind: 'function',
      owner: 'Node',
      name: 'GetScale2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetScale2D() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 526,
      kind: 'function',
      owner: 'Node',
      name: 'GetTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetTransform() end',
      annotations: ['@return Matrix3x4'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 529,
      kind: 'function',
      owner: 'Node',
      name: 'GetWorldPosition',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetWorldPosition() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 532,
      kind: 'function',
      owner: 'Node',
      name: 'GetWorldPosition2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetWorldPosition2D() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 535,
      kind: 'function',
      owner: 'Node',
      name: 'GetWorldRotation',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetWorldRotation() end',
      annotations: ['@return Quaternion'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 538,
      kind: 'function',
      owner: 'Node',
      name: 'GetWorldRotation2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetWorldRotation2D() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 541,
      kind: 'function',
      owner: 'Node',
      name: 'GetWorldDirection',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetWorldDirection() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 544,
      kind: 'function',
      owner: 'Node',
      name: 'GetWorldUp',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetWorldUp() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 547,
      kind: 'function',
      owner: 'Node',
      name: 'GetWorldRight',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetWorldRight() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 550,
      kind: 'function',
      owner: 'Node',
      name: 'GetWorldScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetWorldScale() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 553,
      kind: 'function',
      owner: 'Node',
      name: 'GetSignedWorldScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetSignedWorldScale() end',
      annotations: ['@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 556,
      kind: 'function',
      owner: 'Node',
      name: 'GetWorldScale2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetWorldScale2D() end',
      annotations: ['@return Vector2'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 559,
      kind: 'function',
      owner: 'Node',
      name: 'GetWorldTransform',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetWorldTransform() end',
      annotations: ['@return Matrix3x4'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 563,
      kind: 'function',
      owner: 'Node',
      name: 'LocalToWorld',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:LocalToWorld(position) end',
      annotations: ['@param position Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 567,
      kind: 'function',
      owner: 'Node',
      name: 'LocalToWorld',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:LocalToWorld(vector) end',
      annotations: ['@param vector Vector4', '@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 571,
      kind: 'function',
      owner: 'Node',
      name: 'LocalToWorld2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:LocalToWorld2D(vector) end',
      annotations: ['@param vector Vector2', '@return Vector2'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 575,
      kind: 'function',
      owner: 'Node',
      name: 'WorldToLocal',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:WorldToLocal(position) end',
      annotations: ['@param position Vector3', '@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 579,
      kind: 'function',
      owner: 'Node',
      name: 'WorldToLocal',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:WorldToLocal(vector) end',
      annotations: ['@param vector Vector4', '@return Vector3'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 583,
      kind: 'function',
      owner: 'Node',
      name: 'WorldToLocal2D',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:WorldToLocal2D(vector) end',
      annotations: ['@param vector Vector2', '@return Vector2'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 586,
      kind: 'function',
      owner: 'Node',
      name: 'IsDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:IsDirty() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 590,
      kind: 'function',
      owner: 'Node',
      name: 'GetNumChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetNumChildren(recursive) end',
      annotations: ['@param recursive? boolean', '@return integer'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 595,
      kind: 'function',
      owner: 'Node',
      name: 'GetChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetChild(name, recursive) end',
      annotations: ['@param name string', '@param recursive? boolean', '@return Node'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 600,
      kind: 'function',
      owner: 'Node',
      name: 'GetChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetChild(nameHash, recursive) end',
      annotations: [
        '@param nameHash StringHash|string',
        '@param recursive? boolean',
        '@return Node',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 604,
      kind: 'function',
      owner: 'Node',
      name: 'GetChild',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetChild(index) end',
      annotations: ['@param index integer', '@return Node'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 607,
      kind: 'function',
      owner: 'Node',
      name: 'GetNumComponents',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetNumComponents() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 610,
      kind: 'function',
      owner: 'Node',
      name: 'GetNumNetworkComponents',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetNumNetworkComponents() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 614,
      kind: 'function',
      owner: 'Node',
      name: 'HasComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:HasComponent(type) end',
      annotations: ['@param type StringHash|string', '@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 618,
      kind: 'function',
      owner: 'Node',
      name: 'HasComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:HasComponent(type) end',
      annotations: ['@param type string', '@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 622,
      kind: 'function',
      owner: 'Node',
      name: 'GetVar',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetVar(key) end',
      annotations: ['@param key StringHash|string', '@return Variant'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 626,
      kind: 'function',
      owner: 'Node',
      name: 'GetVar',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetVar(key) end',
      annotations: ['@param key string', '@return Variant'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 629,
      kind: 'function',
      owner: 'Node',
      name: 'GetVars',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetVars() end',
      annotations: ['@return VariantMap'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 633,
      kind: 'function',
      owner: 'Node',
      name: 'GetChildren',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetChildren(recursive) end',
      annotations: ['@param recursive? boolean', '@return Node[]'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 638,
      kind: 'function',
      owner: 'Node',
      name: 'GetChildrenWithComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetChildrenWithComponent(type, recursive) end',
      annotations: ['@param type string', '@param recursive? boolean', '@return Node[]'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 642,
      kind: 'function',
      owner: 'Node',
      name: 'LoadXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:LoadXML(source) end',
      annotations: ['@param source XMLElement', '@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 650,
      kind: 'function',
      owner: 'Node',
      name: 'LoadXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:LoadXML(source, resolver, loadChildren, rewriteIDs, mode) end',
      annotations: [
        '@param source XMLElement',
        '@param resolver SceneResolver',
        '@param loadChildren? boolean',
        '@param rewriteIDs? boolean',
        '@param mode? CreateMode',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 654,
      kind: 'function',
      owner: 'Node',
      name: 'LoadJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:LoadJSON(source) end',
      annotations: ['@param source JSONValue', '@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 662,
      kind: 'function',
      owner: 'Node',
      name: 'LoadJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:LoadJSON(source, resolver, loadChildren, rewriteIDs, mode) end',
      annotations: [
        '@param source JSONValue',
        '@param resolver SceneResolver',
        '@param loadChildren? boolean',
        '@param rewriteIDs? boolean',
        '@param mode? CreateMode',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 670,
      kind: 'function',
      owner: 'Node',
      name: 'Load',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:Load(source, resolver, loadChildren, rewriteIDs, mode) end',
      annotations: [
        '@param source Deserializer',
        '@param resolver SceneResolver',
        '@param loadChildren? boolean',
        '@param rewriteIDs? boolean',
        '@param mode? CreateMode',
        '@return boolean',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 676,
      kind: 'function',
      owner: 'Node',
      name: 'AddComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:AddComponent(component, id, mode) end',
      annotations: [
        '@param component Component',
        '@param id integer',
        '@param mode CreateMode',
        '@return nil',
      ],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 680,
      kind: 'function',
      owner: 'Node',
      name: 'HasTag',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:HasTag(tag) end',
      annotations: ['@param tag string', '@return boolean'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 683,
      kind: 'function',
      owner: 'Node',
      name: 'GetTags',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetTags() end',
      annotations: ['@return StringVector'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 688,
      kind: 'function',
      owner: 'Node',
      name: 'GetChildrenWithTag',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetChildrenWithTag(tag, recursive) end',
      annotations: ['@param tag string', '@param recursive? boolean', '@return Node[]'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 693,
      kind: 'function',
      owner: 'Node',
      name: 'GetChildrenWithName',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:GetChildrenWithName(tag, recursive) end',
      annotations: ['@param tag string', '@param recursive? boolean', '@return Node[]'],
    },
    {
      source: '.emmylua/Node.d.lua',
      line: 697,
      kind: 'function',
      owner: 'Node',
      name: 'SetID',
      documentation: '',
      invocation: 'instance',
      declaration: 'Node:SetID(id) end',
      annotations: ['@param id integer', '@return nil'],
    },
  ]
}
