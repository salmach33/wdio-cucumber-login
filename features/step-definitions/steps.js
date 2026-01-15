import { Given, When, Then } from '@wdio/cucumber-framework'
import LoginPage from '../../pageobjects/login.page.js'
import SecurePage from '../../pageobjects/secure.page.js'

Given('I am on the login page', async () => {
  await LoginPage.open()
})

When(
  'I login with username {string} and password {string}',
  async (username, password) => {
    await LoginPage.login(username, password)
  }
)

Then('I should be logged in successfully', async () => {
  await expect(SecurePage.successMessage).toBeDisplayed()
})

Then('I should see an error message', async () => {
  await expect(LoginPage.flashMessage).toBeDisplayed()
})
