// The compiler reads the htmlparser from a global that index.html loads from a CDN.
const parseDOM = jest.fn(() => ({ parsed: true }))
global.Tautologistics = { NodeHtmlParser: { parseDOM } }

const { AHtmlCompiler } = require('../../src/js/compiler/ahtmlcompiler.js')

describe('AHtmlCompiler', () => {
  test('parseHtml passes the source and parser options to the htmlparser', () => {
    const compiler = new AHtmlCompiler()
    expect(compiler.parseHtml('<p>hi</p>')).toEqual({ parsed: true })
    expect(parseDOM).toHaveBeenCalledWith('<p>hi</p>', {
      enforceEmptyTags: true,
      ignoreWhitespace: true,
      caseSensitiveTags: true,
      caseSensitiveAttr: true,
      verbose: false
    })
  })

  test('stringify drops parentNode and circular references', () => {
    const compiler = new AHtmlCompiler()
    const child = { name: 'p' }
    const root = { name: 'html', children: [child] }
    child.parentNode = root
    child.self = child
    const json = JSON.parse(compiler.stringify(root))
    expect(json).toEqual({ name: 'html', children: [{ name: 'p' }] })
  })
})
