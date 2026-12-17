import { writeFileSync } from 'node:fs'
import { MakerFacts } from './src/sdk/maker-facts.ts'
import { ApiReference } from './src/sdk/ApiReference.ts'
import { TypeScriptDeclarationSerializer } from './src/sdk/TypeScriptDeclarationSerializer.ts'

const reference = new ApiReference(MakerFacts.data)
writeFileSync(
  '.maker/types/maker-sdk.d.ts',
  await new TypeScriptDeclarationSerializer().serialize(MakerFacts.data),
)
writeFileSync('.maker/types/maker-operators.d.ts', await reference.operators())
writeFileSync('docs/maker-api.md', reference.manual())
