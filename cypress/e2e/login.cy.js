import LoginPage from '../pages/LoginPage'

describe('OrangeHRM Login - POM (20 Test Case)', () => {

  const loginPage = new LoginPage()

  beforeEach(() => {
    loginPage.visit()
  })

  // ===============================
  // POSITIVE TEST
  // ===============================

  it('TC01 - Login valid', () => {
    loginPage.login('Admin', 'admin123')
    loginPage.verifyDashboard()
  })

  // ===============================
  // NEGATIVE TEST
  // ===============================

  const negativeCases = [
    { name: 'wrongPassword', username: 'Admin', password: 'wrong123' },
    { name: 'wrongUsername', username: 'WrongAdmin', password: 'admin123' },
    { name: 'emptyUsername', username: '', password: 'admin123' },
    { name: 'emptyPassword', username: 'Admin', password: '' },
    { name: 'emptyBoth', username: '', password: '' },
    { name: 'lowercaseUsername', username: 'admin', password: 'admin123' },
    { name: 'uppercaseUsername', username: 'ADMIN', password: 'admin123' },
    { name: 'uppercasePassword', username: 'Admin', password: 'ADMIN123' },
    { name: 'numericPassword', username: 'Admin', password: '123456' },
    { name: 'usernameSpaceFront', username: ' Admin', password: 'admin123' },
    { name: 'usernameSpaceBack', username: 'Admin ', password: 'admin123' },
    { name: 'passwordSpaceFront', username: 'Admin', password: ' admin123' },
    { name: 'passwordSpaceBack', username: 'Admin', password: 'admin123 ' },
    { name: 'specialUsername', username: 'Admin@#$', password: 'admin123' },
    { name: 'specialPassword', username: 'Admin', password: 'admin@#123' },
    { name: 'longUsername', username: 'Adminnnnnnnnnnnnn', password: 'admin123' },
    { name: 'longPassword', username: 'Admin', password: 'admin123456789999' },
    { name: 'spaceUsername', username: '   ', password: 'admin123' },
    { name: 'spacePassword', username: 'Admin', password: '   ' }
  ]

  negativeCases.forEach((data, index) => {

    it(`TC${index + 2} - Login negative case: ${data.name}`, () => {

      loginPage.login(data.username, data.password)

      // REQUIRED FIELD CASE
      if (
  data.name === 'emptyUsername' ||
  data.name === 'emptyPassword' ||
  data.name === 'emptyBoth' ||
  data.name === 'spaceUsername' ||
  data.name === 'spacePassword'
) {
  loginPage.verifyRequiredField()
}

// YANG LOGIN BERHASIL
else if (
  data.name === 'lowercaseUsername' ||
  data.name === 'uppercaseUsername' ||
  data.name === 'usernameSpaceBack'
) {
  loginPage.verifyDashboard()
}

// SISANYA INVALID
else {
  loginPage.verifyInvalidCredential()
}

    })

  })

})