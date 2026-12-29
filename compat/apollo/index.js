const { ApolloServer } = require('@apollo/server')
const { startStandaloneServer } = require('@apollo/server/standalone')

// Truffle DB supplies one workspace when it constructs its server.
class TruffleServer extends ApolloServer {
  constructor({ context, schema }) {
    super({ schema })
    this.workspaceContext = context
  }

  listen(listen) {
    return startStandaloneServer(this, {
      context: async () => ({ ...this.workspaceContext }),
      listen,
    })
  }

  async executeOperation(request) {
    const { body } = await super.executeOperation(request, {
      contextValue: { ...this.workspaceContext },
    })
    if (body.kind !== 'single') throw new Error('Truffle expects one result per operation')
    return body.singleResult
  }
}

module.exports = { ApolloServer: TruffleServer }
