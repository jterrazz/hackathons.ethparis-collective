// The browser build needs artifacts only. Never load a provider or a deployment account here.
module.exports = {
  compilers: {
    solc: {
      version: require.resolve('solc/soljson.js'),
      settings: { evmVersion: 'byzantium', optimizer: { enabled: true, runs: 200 } }
    }
  }
}
