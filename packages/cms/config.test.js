/**
 * Copyright IBM Corp. 2021, 2025
 * SPDX-License-Identifier: MPL-2.0
 */

process.env.HASHI_DATO_TOKEN = 'test-token'

const config = require('./config')
const withHashicorp = require('@hashicorp/platform-nextjs-plugin')

test('sends no Authorization header when no token is configured', () => {
  const oldToken = process.env.HASHI_DATO_TOKEN
  delete process.env.HASHI_DATO_TOKEN
  jest.resetModules()
  expect(require('./config').headers).toEqual({})
  process.env.HASHI_DATO_TOKEN = oldToken
})

test('uses the token from the environment', () => {
  expect(config.headers.Authorization).toBe('test-token')
})

test('returns the correct url based on the environment', async () => {
  // first we test the default url
  expect(config.url).toBe('https://graphql.datocms.com')

  // then we shim out the env to be preview and dynamically require the module
  // to simulate that it's being run in preview
  const oldEnv = process.env.HASHI_ENV
  jest.resetModules()
  process.env.HASHI_ENV = 'preview'
  const prodConfig = await require('./config')
  expect(prodConfig.url).toBe('https://graphql.datocms.com/preview')

  // finally we reset the HASHI_ENV for subsequent tests
  process.env.HASHI_ENV = oldEnv
})

// this would require an integration test, since nextjs internals set this variable now
test.skip('returns the correct dato token based on withHashicorp options', () => {
  const testToken = '12345'
  withHashicorp({ dato: { token: testToken } })()
  jest.resetModules()
  const clientConfig = require('./config')
  expect(clientConfig.headers.Authorization).toBe(testToken)
})
