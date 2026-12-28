import { sdk } from './sdk'

export const { createBackup, restoreInit } = sdk.setupBackups(async () =>
  sdk.Backups.ofVolumes('home', 'public').setOptions({
    exclude: ['/*/.cache/', '/user/.local/state/open-terminal/logs/'],
  }),
)
