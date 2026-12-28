import { credentialsJson } from '../fileModels/credentials.json'
import { i18n } from '../i18n'
import { sdk } from '../sdk'
import { generateApiKey } from '../utils'

const { InputSpec, Value } = sdk

const inputSpec = InputSpec.of({
  rotate: Value.toggle({
    name: i18n('Generate a new key'),
    description: i18n(
      'Replace the key and restart Open Terminal, which ends running commands. Apps outside this server must be updated with the new key. Open WebUI on this server picks it up by itself.',
    ),
    default: false,
  }),
})

export const apiKey = sdk.Action.withInput(
  'api-key',

  {
    name: i18n('API Key'),
    description: i18n(
      'Show the key that apps need to connect to Open Terminal, or generate a new one.',
    ),
    warning: null,
    allowedStatuses: 'any',
    group: null,
    visibility: 'enabled',
  },

  inputSpec,

  async () => null,

  async ({ effects, input }) => {
    let key = await credentialsJson.read((c) => c.apiKey).once()
    if (input.rotate || !key) {
      key = generateApiKey()
      await credentialsJson.merge(effects, { apiKey: key })
    }

    return {
      version: '1',
      title: i18n('API Key'),
      message: i18n(
        'Anyone with this key can run commands in Open Terminal as any of its users. Give it only to apps you trust.',
      ),
      result: {
        type: 'single',
        value: key,
        masked: true,
        copyable: true,
        qr: false,
        launchable: false,
      },
    }
  },
)
