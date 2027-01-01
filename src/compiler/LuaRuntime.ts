import { Option } from 'static-oop-for-aot'
import { resolve } from 'node:path'
import ts from 'typescript'
import { LuaLibFeature as Feature, LuaTarget, type EmitFile, type Plugin } from 'typescript-to-lua'
import {
  findUsedLualibFeatures,
  readLuaLibFeature,
  resolveRecursiveLualibFeatures,
} from 'typescript-to-lua/dist/LuaLib.js'

export interface LibraryPlan {
  readonly prefix: string
  readonly edits: readonly LibraryEdit[]
  readonly render: (source: string) => string
}

export interface LibraryEdit {
  readonly feature: Feature
  readonly pattern: string
  readonly replacement: string
  readonly count: number
}

/**
 * @need implementation: impl-standard-tstl
 * @need implementation: impl-lua-lsp
 * @need implementation: impl-typescript-lua-translation
 */
export class LuaRuntime implements Plugin {
  private readonly output: string
  private readonly plan: (features: ReadonlySet<Feature>) => LibraryPlan
  public constructor(scripts: string, plan: (features: ReadonlySet<Feature>) => LibraryPlan) {
    this.output = resolve(scripts, 'lualib_bundle.lua')
    this.plan = plan
  }
  public readonly beforeEmit = (
    ...[, , host, files]: Parameters<NonNullable<Plugin['beforeEmit']>>
  ): ts.Diagnostic[] => {
    const bundle: Option<EmitFile> = Option.fromUndefined(
      files.find(
        (file: EmitFile): boolean =>
          file.outputPath === this.output && Option.fromUndefined(file.sourceFiles).isNone(),
      ),
    )
    if (bundle.isNone()) return []
    // 与 RequireMinimal 使用同一组 TSTL 接口。缓存中的原始片段只读，导出表原样保留。
    const target: LuaTarget = LuaTarget.Lua54
    const used: Set<Feature> = findUsedLualibFeatures(
      target,
      host,
      files
        .filter((file: EmitFile): boolean => file !== bundle.value)
        .map((file: EmitFile): string => file.code),
    )
    const features: Set<Feature> = new Set(resolveRecursiveLualibFeatures(used, target, host))
    const plan: LibraryPlan = this.plan(features)
    const edits: ReadonlyMap<Feature, readonly LibraryEdit[]> = Map.groupBy(
      plan.edits,
      (edit: LibraryEdit): Feature => edit.feature,
    )
    const chunks: string[] = []
    let offset: number = 0
    for (const feature of features) {
      const original: string = readLuaLibFeature(feature, target, host)
      let code: string = original
      let matches: boolean = bundle.value.code.startsWith(original, offset)
      for (const { pattern, replacement, count } of Option.fromUndefined(edits.get(feature)).getOr(
        [],
      )) {
        const parts: string[] = code.split(pattern)
        if (parts.length !== count + 1) {
          matches = false
          break
        }
        code = parts.join(replacement)
      }
      if (!matches) {
        // TSTL 会在 beforeEmit 报错后继续遍历计划，清空计划才能阻止部分写入。
        files.splice(0)
        return [
          {
            category: ts.DiagnosticCategory.Error,
            code: 9008,
            file: undefined,
            start: undefined,
            length: undefined,
            messageText: 'TSTL 运行库片段与插件不匹配 ' + feature,
          },
        ]
      }
      chunks.push(plan.render(code))
      offset += original.length + 1
    }
    bundle.value.code = plan.prefix + chunks.join('\n') + '\n' + bundle.value.code.slice(offset)
    return []
  }
}
