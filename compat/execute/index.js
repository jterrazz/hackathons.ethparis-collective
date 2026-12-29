// Keep one GraphQL runtime for the schema, document parser and Apollo.
import { execute as run } from 'graphql-runtime'
export * from 'graphql-runtime'

// Truffle DB still passes its schema and document as separate arguments.
export function execute(schema, document, rootValue, contextValue, variableValues) {
  if (arguments.length === 1) return run(schema)
  return run({ schema, document, rootValue, contextValue, variableValues })
}
