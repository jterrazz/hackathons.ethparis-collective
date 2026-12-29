// Older selectors read the node predicates and findOneChild from domutils.
const { hasChildren, isCDATA, isComment, isDocument, isTag, isText } = require('domhandler')

module.exports = {
    ...require('domutils-esm'),
    findOneChild: (test, nodes) => nodes.find(test),
    hasChildren,
    isCDATA,
    isComment,
    isDocument,
    isTag,
    isText,
}
