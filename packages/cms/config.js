/**
 * Copyright IBM Corp. 2021, 2025
 * SPDX-License-Identifier: MPL-2.0
 */

// Return draft content from Dato app is in preview mode
// Default to production endpoint if undefined to avoid unexpectedly exposing draft content
let url = process.env.HASHI_DATO_ENVIRONMENT
  ? `https://graphql.datocms.com/environments/${process.env.HASHI_DATO_ENVIRONMENT}`
  : 'https://graphql.datocms.com'

if (process.env.HASHI_ENV === 'preview') url += '/preview'

// There is intentionally no default token. Importing this module must not
// throw (the CLI requires it for unrelated commands), so a missing token
// results in no Authorization header and the API rejects the request.
const token = process.env.HASHI_DATO_TOKEN

module.exports = {
  url,
  headers: token ? { Authorization: token } : {},
}
