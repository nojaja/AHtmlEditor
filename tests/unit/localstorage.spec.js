const { LocalStorage } = require('../../src/js/fs/localstorage.js')

describe('LocalStorage', () => {
  let store
  beforeEach(() => {
    store = {}
    global.location = { pathname: '/AHtmlEditor/index.html' }
    global.localStorage = {
      setItem: (k, v) => { store[k] = v },
      getItem: (k) => (k in store ? store[k] : null)
    }
    global.$ = { UIkit: { notify: jest.fn() } }
    jest.spyOn(console, 'log').mockImplementation(() => {})
  })
  afterEach(() => {
    jest.restoreAllMocks()
  })

  test('saveDraft stores the source under a key built from the page path', () => {
    new LocalStorage().saveDraft('<p>draft</p>')
    expect(store['draft.AHtmlEditor.index.html']).toBe(JSON.stringify('<p>draft</p>'))
    expect(global.$.UIkit.notify).toHaveBeenCalled()
  })

  test('loadDraft returns the saved source, or null when nothing is saved', () => {
    const storage = new LocalStorage()
    expect(storage.loadDraft()).toBeNull()
    storage.saveDraft('<p>draft</p>')
    expect(storage.loadDraft()).toBe('<p>draft</p>')
    const cb = jest.fn(v => v)
    storage.loadDraft(null, null, cb)
    expect(cb).toHaveBeenCalledWith('<p>draft</p>')
  })
})
