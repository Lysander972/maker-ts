import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// --- Auto-generated from Scene/SceneArchive
// ---@class SceneArchive
// --- Return success and an error string. options.data is bounded cmsgpack data.
// --- File streams write directly to disk; VectorBuffer explicitly opts into memory output.
// ---@param destination File|VectorBuffer
// ---@param scene Scene
// ---@param options? any
// ---@return boolean success
// ---@return string? error
// --- Return a new Scene and auxiliary data, or nil and an error string.
// ---@param source File|VectorBuffer
// ---@param options? any
// ---@return Scene? scene
// ---@return any dataOrError
// -- Global variables
// ---@type SceneArchive
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/SceneArchive.d.lua',
      line: 5,
      kind: 'class',
      owner: '',
      name: 'SceneArchive',
      documentation: '',
      invocation: 'global',
      declaration: 'SceneArchive',
      annotations: [],
    },
    {
      source: '.emmylua/SceneArchive.d.lua',
      line: 6,
      kind: 'value',
      owner: '',
      name: 'SceneArchive',
      documentation: '',
      invocation: 'global',
      declaration: 'SceneArchive = {}',
      annotations: [],
    },
    {
      source: '.emmylua/SceneArchive.d.lua',
      line: 15,
      kind: 'function',
      owner: 'SceneArchive',
      name: 'Save',
      documentation:
        'Return success and an error string. options.data is bounded cmsgpack data.\nFile streams write directly to disk; VectorBuffer explicitly opts into memory output.',
      invocation: 'instance',
      declaration: 'SceneArchive:Save(scene, destination, options) end',
      annotations: [
        '@param destination File|VectorBuffer',
        '@param scene Scene',
        '@param options? any',
        '@return boolean success',
        '@return string? error',
      ],
    },
    {
      source: '.emmylua/SceneArchive.d.lua',
      line: 22,
      kind: 'function',
      owner: 'SceneArchive',
      name: 'Load',
      documentation: 'Return a new Scene and auxiliary data, or nil and an error string.',
      invocation: 'instance',
      declaration: 'SceneArchive:Load(source, options) end',
      annotations: [
        '@param source File|VectorBuffer',
        '@param options? any',
        '@return Scene? scene',
        '@return any dataOrError',
      ],
    },
    {
      source: '.emmylua/SceneArchive.d.lua',
      line: 27,
      kind: 'value',
      owner: '',
      name: 'sceneArchive',
      documentation: '',
      invocation: 'global',
      declaration: 'sceneArchive = nil',
      annotations: ['@type SceneArchive'],
    },
  ]
}
