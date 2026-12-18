import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/Scene
// --- LoadMode enum values
// ---@alias LoadMode integer
// ---@type LoadMode
// ---@type LoadMode
// ---@type LoadMode
// ---@class Scene : Node
// ---@overload fun(): Scene
// ---@field updateEnabled boolean
// ---@field asyncLoading boolean
// ---@field asyncProgress number
// ---@field asyncLoadMode LoadMode
// ---@field fileName string
// ---@field checksum integer
// ---@field timeScale number
// ---@field elapsedTime number
// ---@field smoothingConstant number
// ---@field snapThreshold number
// ---@field asyncLoadingMs integer
// ---@field threadedUpdate boolean
// ---@field varNamesAttr string
// ---@field GetComponent __union_func__type_str__recursive_bool_opt__ret_ComponentT
// ---@return Scene
// ---@param source File
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param dest File
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param source File
// ---@return boolean
// ---@param source XMLElement
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param dest File
// ---@param indentation? string
// ---@return boolean
// ---@param fileName string
// ---@param indentation? string
// ---@return boolean
// ---@param source File
// ---@return boolean
// ---@param fileName string
// ---@return boolean
// ---@param dest File
// ---@param indentation? string
// ---@return boolean
// ---@param fileName string
// ---@param indentation? string
// ---@return boolean
// ---@param source File
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@param mode? CreateMode
// ---@return Node
// ---@param fileName string
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@param mode? CreateMode
// ---@return Node
// ---@param source File
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@param mode? CreateMode
// ---@return Node
// ---@param fileName string
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@param mode? CreateMode
// ---@return Node
// ---@param source XMLElement
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@param mode? CreateMode
// ---@return Node
// ---@param source File
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@param mode? CreateMode
// ---@return Node
// ---@param fileName string
// ---@param position Vector3
// ---@param rotation Quaternion
// ---@param mode? CreateMode
// ---@return Node
// ---@param file File
// ---@param mode? LoadMode
// ---@return boolean
// ---@param fileName string
// ---@param mode? LoadMode
// ---@return boolean
// ---@param file File
// ---@param mode? LoadMode
// ---@return boolean
// ---@param fileName string
// ---@param mode? LoadMode
// ---@return boolean
// ---@return nil
// ---@param clearReplicated? boolean
// ---@param clearLocal? boolean
// ---@return nil
// ---@param enable boolean
// ---@return nil
// ---@param scale number
// ---@return nil
// ---@param time number
// ---@return nil
// ---@param constant number
// ---@return nil
// ---@param threshold number
// ---@return nil
// ---@param ms integer
// ---@return nil
// --- Return the scene-owned water query service; works without a Renderer.
// ---@return WaterWorld
// ---@param id integer
// ---@return Node
// ---@param id integer
// ---@return boolean
// ---@return boolean
// ---@return boolean
// ---@return number
// ---@return LoadMode
// ---@return string
// ---@return integer
// ---@return number
// ---@return number
// ---@return number
// ---@return number
// ---@return integer
// ---@param hash StringHash|string
// ---@return string
// ---@param timeStep number
// ---@return nil
// ---@return nil
// ---@return nil
// ---@param component Component
// ---@return nil
// ---@return boolean
// ---@param mode CreateMode
// ---@return integer
// ---@param mode CreateMode
// ---@return integer
// ---@param node Node
// ---@return nil
// ---@param node Node
// ---@return nil
// ---@param component Component
// ---@return nil
// ---@param component Component
// ---@return nil
// ---@param value string
// ---@return nil
// ---@return string
// ---@return nil
// ---@param connection Connection
// ---@return nil
// ---@param node Node
// ---@return nil
// ---@param component Component
// ---@return nil
// ---@param node Node
// ---@return nil
// ---@param tag string
// ---@return Node[]
// -- Global variables
// ---@type integer
// ---@type integer
// ---@type integer
// ---@type integer
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/Scene.d.lua',
      line: 6,
      kind: 'alias',
      owner: '',
      name: 'LoadMode',
      documentation: 'LoadMode enum values',
      invocation: 'global',
      declaration: 'LoadMode integer',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 9,
      kind: 'value',
      owner: '',
      name: 'LOAD_RESOURCES_ONLY',
      documentation: '',
      invocation: 'global',
      declaration: 'LOAD_RESOURCES_ONLY = 0',
      annotations: ['@type LoadMode'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 11,
      kind: 'value',
      owner: '',
      name: 'LOAD_SCENE',
      documentation: '',
      invocation: 'global',
      declaration: 'LOAD_SCENE = LOAD_SCENE',
      annotations: ['@type LoadMode'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'LOAD_SCENE_AND_RESOURCES',
      documentation: '',
      invocation: 'global',
      declaration: 'LOAD_SCENE_AND_RESOURCES = LOAD_SCENE_AND_RESOURCES',
      annotations: ['@type LoadMode'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 15,
      kind: 'class',
      owner: '',
      name: 'Scene',
      documentation: '',
      invocation: 'global',
      declaration: 'Scene : Node',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 17,
      kind: 'field',
      owner: 'Scene',
      name: 'updateEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'updateEnabled boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 18,
      kind: 'field',
      owner: 'Scene',
      name: 'asyncLoading',
      documentation: '',
      invocation: 'instance',
      declaration: 'asyncLoading boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 19,
      kind: 'field',
      owner: 'Scene',
      name: 'asyncProgress',
      documentation: '',
      invocation: 'instance',
      declaration: 'asyncProgress number',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 20,
      kind: 'field',
      owner: 'Scene',
      name: 'asyncLoadMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'asyncLoadMode LoadMode',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 21,
      kind: 'field',
      owner: 'Scene',
      name: 'fileName',
      documentation: '',
      invocation: 'instance',
      declaration: 'fileName string',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 22,
      kind: 'field',
      owner: 'Scene',
      name: 'checksum',
      documentation: '',
      invocation: 'instance',
      declaration: 'checksum integer',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 23,
      kind: 'field',
      owner: 'Scene',
      name: 'timeScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'timeScale number',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 24,
      kind: 'field',
      owner: 'Scene',
      name: 'elapsedTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'elapsedTime number',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 25,
      kind: 'field',
      owner: 'Scene',
      name: 'smoothingConstant',
      documentation: '',
      invocation: 'instance',
      declaration: 'smoothingConstant number',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 26,
      kind: 'field',
      owner: 'Scene',
      name: 'snapThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'snapThreshold number',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 27,
      kind: 'field',
      owner: 'Scene',
      name: 'asyncLoadingMs',
      documentation: '',
      invocation: 'instance',
      declaration: 'asyncLoadingMs integer',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 28,
      kind: 'field',
      owner: 'Scene',
      name: 'threadedUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'threadedUpdate boolean',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 29,
      kind: 'field',
      owner: 'Scene',
      name: 'varNamesAttr',
      documentation: '',
      invocation: 'instance',
      declaration: 'varNamesAttr string',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 30,
      kind: 'field',
      owner: 'Scene',
      name: 'GetComponent',
      documentation: '',
      invocation: 'instance',
      declaration: 'GetComponent __union_func__type_str__recursive_bool_opt__ret_ComponentT',
      annotations: [],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 31,
      kind: 'value',
      owner: '',
      name: 'Scene',
      documentation: '',
      invocation: 'global',
      declaration: 'Scene = {}',
      annotations: ['@overload fun(): Scene'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 34,
      kind: 'function',
      owner: 'Scene',
      name: 'new',
      documentation: '',
      invocation: 'static',
      declaration: 'Scene.new() end',
      annotations: ['@return Scene'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 38,
      kind: 'function',
      owner: 'Scene',
      name: 'Load',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:Load(source) end',
      annotations: ['@param source File', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 42,
      kind: 'function',
      owner: 'Scene',
      name: 'Load',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:Load(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 46,
      kind: 'function',
      owner: 'Scene',
      name: 'Save',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:Save(dest) end',
      annotations: ['@param dest File', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 50,
      kind: 'function',
      owner: 'Scene',
      name: 'Save',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:Save(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 54,
      kind: 'function',
      owner: 'Scene',
      name: 'LoadXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:LoadXML(source) end',
      annotations: ['@param source File', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 58,
      kind: 'function',
      owner: 'Scene',
      name: 'LoadXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:LoadXML(source) end',
      annotations: ['@param source XMLElement', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 62,
      kind: 'function',
      owner: 'Scene',
      name: 'LoadXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:LoadXML(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 67,
      kind: 'function',
      owner: 'Scene',
      name: 'SaveXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:SaveXML(dest, indentation) end',
      annotations: ['@param dest File', '@param indentation? string', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 72,
      kind: 'function',
      owner: 'Scene',
      name: 'SaveXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:SaveXML(fileName, indentation) end',
      annotations: ['@param fileName string', '@param indentation? string', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 76,
      kind: 'function',
      owner: 'Scene',
      name: 'LoadJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:LoadJSON(source) end',
      annotations: ['@param source File', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 80,
      kind: 'function',
      owner: 'Scene',
      name: 'LoadJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:LoadJSON(fileName) end',
      annotations: ['@param fileName string', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 85,
      kind: 'function',
      owner: 'Scene',
      name: 'SaveJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:SaveJSON(dest, indentation) end',
      annotations: ['@param dest File', '@param indentation? string', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 90,
      kind: 'function',
      owner: 'Scene',
      name: 'SaveJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:SaveJSON(fileName, indentation) end',
      annotations: ['@param fileName string', '@param indentation? string', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 97,
      kind: 'function',
      owner: 'Scene',
      name: 'Instantiate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:Instantiate(source, position, rotation, mode) end',
      annotations: [
        '@param source File',
        '@param position Vector3',
        '@param rotation Quaternion',
        '@param mode? CreateMode',
        '@return Node',
      ],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 104,
      kind: 'function',
      owner: 'Scene',
      name: 'Instantiate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:Instantiate(fileName, position, rotation, mode) end',
      annotations: [
        '@param fileName string',
        '@param position Vector3',
        '@param rotation Quaternion',
        '@param mode? CreateMode',
        '@return Node',
      ],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 111,
      kind: 'function',
      owner: 'Scene',
      name: 'InstantiateXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:InstantiateXML(source, position, rotation, mode) end',
      annotations: [
        '@param source File',
        '@param position Vector3',
        '@param rotation Quaternion',
        '@param mode? CreateMode',
        '@return Node',
      ],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 118,
      kind: 'function',
      owner: 'Scene',
      name: 'InstantiateXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:InstantiateXML(fileName, position, rotation, mode) end',
      annotations: [
        '@param fileName string',
        '@param position Vector3',
        '@param rotation Quaternion',
        '@param mode? CreateMode',
        '@return Node',
      ],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 125,
      kind: 'function',
      owner: 'Scene',
      name: 'InstantiateXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:InstantiateXML(source, position, rotation, mode) end',
      annotations: [
        '@param source XMLElement',
        '@param position Vector3',
        '@param rotation Quaternion',
        '@param mode? CreateMode',
        '@return Node',
      ],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 132,
      kind: 'function',
      owner: 'Scene',
      name: 'InstantiateJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:InstantiateJSON(source, position, rotation, mode) end',
      annotations: [
        '@param source File',
        '@param position Vector3',
        '@param rotation Quaternion',
        '@param mode? CreateMode',
        '@return Node',
      ],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 139,
      kind: 'function',
      owner: 'Scene',
      name: 'InstantiateJSON',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:InstantiateJSON(fileName, position, rotation, mode) end',
      annotations: [
        '@param fileName string',
        '@param position Vector3',
        '@param rotation Quaternion',
        '@param mode? CreateMode',
        '@return Node',
      ],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 144,
      kind: 'function',
      owner: 'Scene',
      name: 'LoadAsync',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:LoadAsync(file, mode) end',
      annotations: ['@param file File', '@param mode? LoadMode', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 149,
      kind: 'function',
      owner: 'Scene',
      name: 'LoadAsync',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:LoadAsync(fileName, mode) end',
      annotations: ['@param fileName string', '@param mode? LoadMode', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 154,
      kind: 'function',
      owner: 'Scene',
      name: 'LoadAsyncXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:LoadAsyncXML(file, mode) end',
      annotations: ['@param file File', '@param mode? LoadMode', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 159,
      kind: 'function',
      owner: 'Scene',
      name: 'LoadAsyncXML',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:LoadAsyncXML(fileName, mode) end',
      annotations: ['@param fileName string', '@param mode? LoadMode', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 162,
      kind: 'function',
      owner: 'Scene',
      name: 'StopAsyncLoading',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:StopAsyncLoading() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 167,
      kind: 'function',
      owner: 'Scene',
      name: 'Clear',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:Clear(clearReplicated, clearLocal) end',
      annotations: ['@param clearReplicated? boolean', '@param clearLocal? boolean', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 171,
      kind: 'function',
      owner: 'Scene',
      name: 'SetUpdateEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:SetUpdateEnabled(enable) end',
      annotations: ['@param enable boolean', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 175,
      kind: 'function',
      owner: 'Scene',
      name: 'SetTimeScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:SetTimeScale(scale) end',
      annotations: ['@param scale number', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 179,
      kind: 'function',
      owner: 'Scene',
      name: 'SetElapsedTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:SetElapsedTime(time) end',
      annotations: ['@param time number', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 183,
      kind: 'function',
      owner: 'Scene',
      name: 'SetSmoothingConstant',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:SetSmoothingConstant(constant) end',
      annotations: ['@param constant number', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 187,
      kind: 'function',
      owner: 'Scene',
      name: 'SetSnapThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:SetSnapThreshold(threshold) end',
      annotations: ['@param threshold number', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 191,
      kind: 'function',
      owner: 'Scene',
      name: 'SetAsyncLoadingMs',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:SetAsyncLoadingMs(ms) end',
      annotations: ['@param ms integer', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 195,
      kind: 'function',
      owner: 'Scene',
      name: 'GetWaterWorld',
      documentation: 'Return the scene-owned water query service; works without a Renderer.',
      invocation: 'instance',
      declaration: 'Scene:GetWaterWorld() end',
      annotations: ['@return WaterWorld'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 199,
      kind: 'function',
      owner: 'Scene',
      name: 'GetNode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetNode(id) end',
      annotations: ['@param id integer', '@return Node'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 203,
      kind: 'function',
      owner: 'Scene',
      name: 'IsReplicatedID',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:IsReplicatedID(id) end',
      annotations: ['@param id integer', '@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 206,
      kind: 'function',
      owner: 'Scene',
      name: 'IsUpdateEnabled',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:IsUpdateEnabled() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 209,
      kind: 'function',
      owner: 'Scene',
      name: 'IsAsyncLoading',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:IsAsyncLoading() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 212,
      kind: 'function',
      owner: 'Scene',
      name: 'GetAsyncProgress',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetAsyncProgress() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 215,
      kind: 'function',
      owner: 'Scene',
      name: 'GetAsyncLoadMode',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetAsyncLoadMode() end',
      annotations: ['@return LoadMode'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 218,
      kind: 'function',
      owner: 'Scene',
      name: 'GetFileName',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetFileName() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 221,
      kind: 'function',
      owner: 'Scene',
      name: 'GetChecksum',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetChecksum() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 224,
      kind: 'function',
      owner: 'Scene',
      name: 'GetTimeScale',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetTimeScale() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 227,
      kind: 'function',
      owner: 'Scene',
      name: 'GetElapsedTime',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetElapsedTime() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 230,
      kind: 'function',
      owner: 'Scene',
      name: 'GetSmoothingConstant',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetSmoothingConstant() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 233,
      kind: 'function',
      owner: 'Scene',
      name: 'GetSnapThreshold',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetSnapThreshold() end',
      annotations: ['@return number'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 236,
      kind: 'function',
      owner: 'Scene',
      name: 'GetAsyncLoadingMs',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetAsyncLoadingMs() end',
      annotations: ['@return integer'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 240,
      kind: 'function',
      owner: 'Scene',
      name: 'GetVarName',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetVarName(hash) end',
      annotations: ['@param hash StringHash|string', '@return string'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 244,
      kind: 'function',
      owner: 'Scene',
      name: 'Update',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:Update(timeStep) end',
      annotations: ['@param timeStep number', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 247,
      kind: 'function',
      owner: 'Scene',
      name: 'BeginThreadedUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:BeginThreadedUpdate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 250,
      kind: 'function',
      owner: 'Scene',
      name: 'EndThreadedUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:EndThreadedUpdate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 254,
      kind: 'function',
      owner: 'Scene',
      name: 'DelayedMarkedDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:DelayedMarkedDirty(component) end',
      annotations: ['@param component Component', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 257,
      kind: 'function',
      owner: 'Scene',
      name: 'IsThreadedUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:IsThreadedUpdate() end',
      annotations: ['@return boolean'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 261,
      kind: 'function',
      owner: 'Scene',
      name: 'GetFreeNodeID',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetFreeNodeID(mode) end',
      annotations: ['@param mode CreateMode', '@return integer'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 265,
      kind: 'function',
      owner: 'Scene',
      name: 'GetFreeComponentID',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetFreeComponentID(mode) end',
      annotations: ['@param mode CreateMode', '@return integer'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 269,
      kind: 'function',
      owner: 'Scene',
      name: 'NodeAdded',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:NodeAdded(node) end',
      annotations: ['@param node Node', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 273,
      kind: 'function',
      owner: 'Scene',
      name: 'NodeRemoved',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:NodeRemoved(node) end',
      annotations: ['@param node Node', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 277,
      kind: 'function',
      owner: 'Scene',
      name: 'ComponentAdded',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:ComponentAdded(component) end',
      annotations: ['@param component Component', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 281,
      kind: 'function',
      owner: 'Scene',
      name: 'ComponentRemoved',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:ComponentRemoved(component) end',
      annotations: ['@param component Component', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 285,
      kind: 'function',
      owner: 'Scene',
      name: 'SetVarNamesAttr',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:SetVarNamesAttr(value) end',
      annotations: ['@param value string', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 288,
      kind: 'function',
      owner: 'Scene',
      name: 'GetVarNamesAttr',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetVarNamesAttr() end',
      annotations: ['@return string'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 291,
      kind: 'function',
      owner: 'Scene',
      name: 'PrepareNetworkUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:PrepareNetworkUpdate() end',
      annotations: ['@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 295,
      kind: 'function',
      owner: 'Scene',
      name: 'CleanupConnection',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:CleanupConnection(connection) end',
      annotations: ['@param connection Connection', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 299,
      kind: 'function',
      owner: 'Scene',
      name: 'MarkNetworkUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:MarkNetworkUpdate(node) end',
      annotations: ['@param node Node', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 303,
      kind: 'function',
      owner: 'Scene',
      name: 'MarkNetworkUpdate',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:MarkNetworkUpdate(component) end',
      annotations: ['@param component Component', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 307,
      kind: 'function',
      owner: 'Scene',
      name: 'MarkReplicationDirty',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:MarkReplicationDirty(node) end',
      annotations: ['@param node Node', '@return nil'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 311,
      kind: 'function',
      owner: 'Scene',
      name: 'GetNodesWithTag',
      documentation: '',
      invocation: 'instance',
      declaration: 'Scene:GetNodesWithTag(tag) end',
      annotations: ['@param tag string', '@return Node[]'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 316,
      kind: 'value',
      owner: '',
      name: 'FIRST_REPLICATED_ID',
      documentation: '',
      invocation: 'global',
      declaration: 'FIRST_REPLICATED_ID = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 318,
      kind: 'value',
      owner: '',
      name: 'LAST_REPLICATED_ID',
      documentation: '',
      invocation: 'global',
      declaration: 'LAST_REPLICATED_ID = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 320,
      kind: 'value',
      owner: '',
      name: 'FIRST_LOCAL_ID',
      documentation: '',
      invocation: 'global',
      declaration: 'FIRST_LOCAL_ID = nil',
      annotations: ['@type integer'],
    },
    {
      source: '.emmylua/Scene.d.lua',
      line: 322,
      kind: 'value',
      owner: '',
      name: 'LAST_LOCAL_ID',
      documentation: '',
      invocation: 'global',
      declaration: 'LAST_LOCAL_ID = nil',
      annotations: ['@type integer'],
    },
  ]
}
