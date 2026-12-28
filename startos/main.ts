import { credentialsJson } from './fileModels/credentials.json'
import { i18n } from './i18n'
import { sdk } from './sdk'
import { apiPort } from './utils'

export const main = sdk.setupMain(async ({ effects }) => {
  console.info(i18n('Starting Open Terminal!'))

  const apiKey = await credentialsJson.read((c) => c.apiKey).const(effects)
  if (!apiKey) throw new Error('credentials.json apiKey not found')

  const subcontainer = sdk.SubContainer.of(
    effects,
    { imageId: 'open-terminal' },
    sdk.Mounts.of().mountVolume({
      volume: sdk.volumes.home,
      subpath: null,
      mountpoint: '/home',
      readonly: false,
    }),
    'open-terminal-sub',
  )

  return (
    sdk.Daemons.of(effects)
      // The volume hides the image's /home/user, which the entrypoint requires.
      .addOneshot('server-home', {
        subcontainer,
        exec: {
          command: [
            'install',
            '-d',
            '-m',
            '700',
            '-o',
            'user',
            '-g',
            'user',
            '/home/user',
          ],
          user: 'root',
          cwd: '/',
        },
        requires: [],
      })
      .addDaemon('primary', {
        subcontainer,
        exec: {
          command: sdk.useEntrypoint(),
          runAsInit: true,
          env: {
            OPEN_TERMINAL_API_KEY: apiKey,
            OPEN_TERMINAL_MULTI_USER: 'true',
          },
        },
        ready: {
          display: i18n('API'),
          gracePeriod: 60_000,
          fn: (signal) =>
            sdk.healthCheck.checkWebUrl(
              effects,
              `http://localhost:${apiPort}/health`,
              {
                accept: (r) => r.ok,
                signal,
                successMessage: i18n('Open Terminal is ready'),
                errorMessage: i18n('Open Terminal is not ready'),
              },
            ),
        },
        requires: ['server-home'],
      })
  )
})
