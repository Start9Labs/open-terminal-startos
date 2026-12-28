export const DEFAULT_LANG = 'en_US'

const dict = {
  'Starting Open Terminal!': 0,
  API: 1,
  'Open Terminal is ready': 2,
  'Open Terminal is not ready': 3,
  'For connecting Open WebUI or another app. Requires the key from the API Key action.': 4,
  'API Key': 5,
  'Show the key that apps need to connect to Open Terminal, or generate a new one.': 6,
  'Generate a new key': 7,
  'Replace the key and restart Open Terminal, which ends running commands. Apps outside this server must be updated with the new key. Open WebUI on this server picks it up by itself.': 8,
  'Anyone with this key can run commands in Open Terminal as any of its users. Give it only to apps you trust.': 9,
} as const

/**
 * Plumbing. DO NOT EDIT.
 */
export type I18nKey = keyof typeof dict
export type LangDict = Record<(typeof dict)[I18nKey], string>
export default dict
