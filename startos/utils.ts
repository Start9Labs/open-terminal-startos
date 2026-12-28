import { utils } from '@start9labs/start-sdk'

export const apiPort = 8000
export const apiHostId = 'api-multi'

export const generateApiKey = () =>
  utils.getDefaultString({ charset: 'a-z,A-Z,0-9', len: 48 })
