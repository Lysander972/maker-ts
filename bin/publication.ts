class PublicationSourceError extends Error {
  private readonly label: string = 'PublicationSourceError'
  public override get name(): string {
    return this.label
  }
  public constructor(message: string) {
    super(message)
  }
}
export class Publication {
  private constructor() {}
  /**
   * @need implementation: impl-public-site
   */
  public static publicReadme(source: string): string {
    const end: number = source.indexOf('<!-- public:end -->')
    if (end < 0) throw new PublicationSourceError('README.md 缺少公开内容结束标记')
    let text: string = source.slice(0, end).trimEnd()
    for (const dir of ['src/', 'templates/', 'test/']) {
      text = text.replaceAll(
        '](' + dir,
        '](https://github.com/Lysander972/maker-ts/blob/main/' + dir,
      )
    }
    return text + '\n'
  }

  /**
   * @need implementation: impl-public-site
   */
  public static readonly assets: readonly string[] = [
    'docs/index.html',
    'docs/aot.md',
    'docs/theme.css',
    'docs/maker-ts.svg',
    'docs/gpl-3.0.txt',
    'docs/maker-cli-license.txt',
    'docs/maker-cli-third-party-notices.txt',
    'docs/typescript-to-lua-license.txt',
    'docs/maker-skills-license.txt',
    'docs/lua-ui-to-json-license.txt',
    'docs/urhox-libs-license.txt',
    'docs/games.html',
    'test/games/README.md',
    ...['blocks', 'merge', 'snake', 'sudoku'].flatMap((game: string): string[] =>
      ['src/board.ts', 'src/main.ts', 'src/screen.tsx', 'test/main.test.ts', 'test/verify.ts'].map(
        (path: string): string => 'test/games/' + game + '/' + path,
      ),
    ),
  ]
}
