import { CheckCommand } from '../cli/CheckCommand.ts'
import { TypeScriptProject } from '../infrastructure/TypeScriptProject.ts'
import { CheckService } from '../inspection/CheckService.ts'
import { CloneScanner } from '../infrastructure/CloneScanner.ts'

export class Main {
  private constructor() {}

  public static async run(args: readonly string[]): Promise<number> {
    const service: CheckService = new CheckService(new TypeScriptProject(), new CloneScanner())
    const command: CheckCommand = new CheckCommand(service)
    return command.run(args)
  }
}
