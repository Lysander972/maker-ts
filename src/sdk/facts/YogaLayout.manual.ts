import type { MakerApiEntry } from '../MakerApiFacts.ts'
// ---@meta
// -- =============================================================================
// -- Yoga Layout Types (Manual Definitions)
// -- =============================================================================
// -- These types are referenced by YogaLayout.pkg but not defined there.
// -- YGNodeRef and YGConfigRef are opaque pointers from the Yoga library.
// ---@class YGNodeRef Yoga layout node reference
// ---@class YGConfigRef Yoga configuration reference
export class SourceFacts {
  private constructor() {}
  public static readonly entries: readonly MakerApiEntry[] = [
    {
      source: '.emmylua/YogaLayout.manual.d.lua',
      line: 9,
      kind: 'class',
      owner: '',
      name: 'YGNodeRef',
      documentation: '',
      invocation: 'global',
      declaration: 'YGNodeRef Yoga layout node reference',
      annotations: [],
    },
    {
      source: '.emmylua/YogaLayout.manual.d.lua',
      line: 10,
      kind: 'value',
      owner: '',
      name: 'YGNodeRef',
      documentation: '',
      invocation: 'global',
      declaration: 'YGNodeRef = {}',
      annotations: [],
    },
    {
      source: '.emmylua/YogaLayout.manual.d.lua',
      line: 12,
      kind: 'class',
      owner: '',
      name: 'YGConfigRef',
      documentation: '',
      invocation: 'global',
      declaration: 'YGConfigRef Yoga configuration reference',
      annotations: [],
    },
    {
      source: '.emmylua/YogaLayout.manual.d.lua',
      line: 13,
      kind: 'value',
      owner: '',
      name: 'YGConfigRef',
      documentation: '',
      invocation: 'global',
      declaration: 'YGConfigRef = {}',
      annotations: [],
    },
  ]
}
