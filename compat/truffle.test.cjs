const assert = require('node:assert/strict')
const test = require('node:test')
const { getTruffleDb } = require('@truffle/db-loader')

const db = getTruffleDb()
const adapter = { name: 'memory' }
const query = 'query Projects($show: Boolean!) { projects @include(if: $show) { id } }'
const variables = { show: true }

test('Truffle passes its workspace and variables to the GraphQL executor', async () => {
  const result = await db.connect({ adapter }).execute(query, variables)
  assert.ifError(result.errors?.[0])
  assert.deepEqual(result.data.projects, [])
})

test('in-memory operations return data and report invalid fields', async t => {
  const server = db.serve({ adapter })
  t.after(() => server.stop())
  const result = await server.executeOperation({ query, variables })
  assert.ifError(result.errors?.[0])
  assert.deepEqual(result.data.projects, [])
  const invalid = await server.executeOperation({ query: '{ unknownField }' })
  assert.equal(invalid.errors[0].extensions.code, 'GRAPHQL_VALIDATION_FAILED')
})

test('the Truffle server listens on the requested loopback address', async t => {
  const server = db.serve({ adapter })
  const { url } = await server.listen({ host: '127.0.0.1', port: 0 })
  t.after(() => server.stop())
  assert.equal(new URL(url).hostname, '127.0.0.1')
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  })
  assert.equal(response.status, 200)
  assert.deepEqual(await response.json(), { data: { projects: [] } })
})
