
import Page from './page.js'

class LoginPage extends Page {
  get username() { return $('#username') }
  get password() { return $('#password') }
  get loginButton() { return $('button[type="submit"]') }
  get flashMessage() { return $('#flash') }

  async open() {
    await super.open('login')  // ouvre baseUrl/login
  }

  async login(user, pass) {
    await this.username.waitForDisplayed()
    await this.username.setValue(user)
    await this.password.setValue(pass)
    await this.loginButton.waitForClickable()
    await this.loginButton.click()
  }
}

export default new LoginPage()
