class LoginPage {

  visit() {
    cy.visit('https://opensource-demo.orangehrmlive.com/')
  }

  inputUsername(username) {
    cy.get('input[name="username"]').clear()
    if (username) {
      cy.get('input[name="username"]').type(username)
    }
  }

  inputPassword(password) {
    cy.get('input[name="password"]').clear()
    if (password) {
      cy.get('input[name="password"]').type(password)
    }
  }

  clickLogin() {
    cy.get('button[type="submit"]').click()
  }

  login(username, password) {
    this.inputUsername(username)
    this.inputPassword(password)
    this.clickLogin()
  }

  verifyDashboard() {
    cy.url().should('include', '/dashboard')
  }

  verifyInvalidCredential() {
    cy.get('.oxd-alert-content-text')
      .should('be.visible')
      .and('contain.text', 'Invalid credentials')
  }

  verifyRequiredField() {
    cy.get('.oxd-input-field-error-message')
      .should('be.visible')
      .and('contain.text', 'Required')
  }

}

export default LoginPage