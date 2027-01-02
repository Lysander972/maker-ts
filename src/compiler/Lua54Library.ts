import { parse, type Node, type FunctionDeclaration, type Identifier } from 'luaparse'
import type { Plugin } from 'typescript-to-lua'
import { basename } from 'node:path'
import { Option } from 'static-oop-for-aot'

import { z } from 'zod'
interface Span {
  readonly range: [number, number]
}
interface Change {
  readonly start: number
  readonly end: number
  readonly text: string
}

/**
 * TSTL 的 Lua54 目标使用 universal 运行库。仅对它的输出计划消除旧版本分支和未使用的形参。
 * @need implementation: impl-sdk-clean-lua
 */
export class Lua54Library {
  private constructor() {}
  private static readonly location: z.ZodType<Span> = z.object({
    range: z.tuple([z.number(), z.number()]),
  })
  public static readonly beforeEmit = (
    ...args: Parameters<NonNullable<Plugin['beforeEmit']>>
  ): void => {
    for (const file of args[3]) {
      if (
        basename(file.outputPath) === 'lualib_bundle.lua' &&
        Option.fromUndefined(file.sourceFiles).isNone()
      )
        file.code = Lua54Library.specialize(file.code)
    }
  }
  private static specialize(code: string): string {
    let output: string = code
    const changes: Change[] = []
    const uses: Set<Identifier> = new Set()
    const functions: FunctionDeclaration[] = []
    const span = (node: Node): [number, number] => Lua54Library.location.parse(node).range
    const source = (node: Node): string => code.slice(...span(node))
    const replace = (node: Node, text: string): void => {
      const [start, end]: [number, number] = span(node)
      changes.push({ start, end, text })
    }
    parse(code, {
      luaVersion: '5.3',
      ranges: true,
      scope: true,
      comments: false,
      onCreateNode(node: Node): void {
        if (node.type === 'Identifier' && node.name === 'self') uses.add(node)
        if (node.type === 'FunctionDeclaration') {
          functions.push(node)
          for (const param of node.parameters) if (param.type === 'Identifier') uses.delete(param)
        }
        if (
          node.type === 'LogicalExpression' &&
          node.operator === 'or' &&
          source(node.left) === 'unpack' &&
          source(node.right) === 'table.unpack'
        )
          replace(node, source(node.right))
        if (
          node.type === 'ElseifClause' &&
          node.condition.type === 'BinaryExpression' &&
          node.condition.operator === '==' &&
          source(node.condition.left) === '_VERSION' &&
          source(node.condition.right) === '"Lua 5.1"'
        )
          replace(node, '')
      },
    })
    // luaparse 按后序返回函数。内层自带 self 时，其引用不属于外层形参。
    for (const fn of functions) {
      const self: Option<Node> = Option.fromUndefined(fn.parameters[0])
      if (self.isNone() || self.value.type !== 'Identifier' || self.value.name !== 'self') continue
      const [start, end]: [number, number] = span(fn)
      let used: boolean = false
      for (const use of uses) {
        const [position]: [number, number] = span(use)
        if (start <= position && position < end) {
          used = true
          uses.delete(use)
        }
      }
      if (!used) replace(self.value, '_self')
    }
    for (const change of changes.toSorted((a: Change, b: Change): number => b.start - a.start))
      output = output.slice(0, change.start) + change.text + output.slice(change.end)
    return output
  }
}
