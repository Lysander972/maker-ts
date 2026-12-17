import { readFileSync } from 'node:fs'

export class ProjectSettings {
  private constructor() {}

  public static read(path: string): string {
    return readFileSync(path, 'utf8')
  }
}
