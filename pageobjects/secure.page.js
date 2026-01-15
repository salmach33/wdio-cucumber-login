import Page from './page.js'

class SecurePage extends Page {
  get successMessage() {
    return $('#flash')
  }
}

export default new SecurePage()


