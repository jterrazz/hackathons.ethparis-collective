// Vue Loader 15 generates a default import even for plain styles. Its style
// module exports only side effects. CSS modules still need their class map.
module.exports = function vueStyleImports (code, map) {
  if (this.resourceQuery) return this.callback(null, code, map)
  const output = code.replace(/^import style\d+ from ("[^"\n]*\?vue&type=style&[^"\n]*")$/gm, (line, request) => {
    return /&module(?:[=&"])/.test(request) ? line : 'import ' + request
  })
  this.callback(null, output, map)
}
