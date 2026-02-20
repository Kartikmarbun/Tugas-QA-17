import LoginPage from '../../pages/LoginPage'
import loginData from '../../fixtures/loginData.json'

const loginPage = new LoginPage()

describe('Tugas QA - OrangeHRM Login dengan POM', () => {

  beforeEach(() => {
    loginPage.visit()
  })

  it('TC01 - Login sukses dengan user valid', () => {
    loginPage.inputUsername(loginData.validUser.username)
    loginPage.inputPassword(loginData.validUser.password)
    loginPage.clickLogin()
    loginPage.verifyDashboard()
  })

  it('TC02 - Login gagal dengan password salah', () => {
    loginPage.inputUsername(loginData.validUser.username)
    loginPage.inputPassword('salahPassword')
    loginPage.clickLogin()
    loginPage.verifyError()
  })

  it('TC03 - Login gagal dengan username salah', () => {
    loginPage.inputUsername('UserSalah')
    loginPage.inputPassword(loginData.validUser.password)
    loginPage.clickLogin()
    loginPage.verifyError()
  })

  it('TC04 - Validasi required field (kosong semua)', () => {
    loginPage.clickLogin()
    loginPage.verifyRequired()
  })

  it('TC05 - Validasi required field (hanya username)', () => {
    loginPage.inputUsername(loginData.validUser.username)
    loginPage.clickLogin()
    loginPage.verifyRequired()
  })

})
