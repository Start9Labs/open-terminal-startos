import { credentialsJson } from '../fileModels/credentials.json'
import { sdk } from '../sdk'
import { generateApiKey } from '../utils'

export const initializeService = sdk.setupOnInit(async (effects) => {
  const apiKey = await credentialsJson.read((c) => c.apiKey).const(effects)
  if (apiKey) return
  await credentialsJson.merge(
    effects,
    { apiKey: generateApiKey() },
    { allowWriteAfterConst: true },
  )
})
