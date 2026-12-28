import { setupManifest } from '@start9labs/start-sdk'
import { long, short } from './i18n'

export const manifest = setupManifest({
  id: 'open-terminal',
  title: 'Open Terminal',
  license: 'MIT',
  packageRepo: 'https://github.com/Start9Labs/open-terminal-startos',
  upstreamRepo: 'https://github.com/open-webui/open-terminal',
  marketingUrl: 'https://docs.openwebui.com/features/open-terminal/',
  donationUrl: null,
  description: { short, long },
  volumes: ['home', 'public'],
  images: {
    'open-terminal': {
      source: {
        dockerTag:
          'ghcr.io/open-webui/open-terminal:0.19.4@sha256:348666ae902584b3945156006965034d5e9007548d9f252a53c587c0a316457b',
      },
      arch: ['x86_64', 'aarch64'],
    },
  },
})
