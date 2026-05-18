import { loginSelectors } from '../selectors/loginSelectors'

class LoginPage {


acessarTelaLogin() {
    cy.intercept('GET', '**/login').as('getLogin')
    cy.clicar(loginSelectors.botaoLoginHome)
    cy.wait('@getLogin')
}

preencherSignup(nome, email) {
    cy.digitar(loginSelectors.inputNomeCadastro,nome)
    cy.digitar(loginSelectors.inputEmailCadastro,email)
}

preencherLogin(email, senha) {
    cy.digitar(loginSelectors.inputEmailLogin,email)
    cy.digitar(loginSelectors.inputSenhaLogin,senha)
}

acessarTelaCadastro() {
    cy.intercept('POST', '**/signup').as('postsignup')
    cy.clicar(loginSelectors.botaoSignup)
    cy.wait('@postsignup')
}

deslogar() {
    cy.intercept('GET', '**/login').as('getLogin')
    cy.clicar(loginSelectors.botaoLogout)
    cy.wait('@getLogin')
}  

clicarLogar(mensagem) {
    cy.clicarValidar(loginSelectors.botaoLogin, mensagem)
}

validarEmailExistente(mensagem) {
    cy.clicarValidar(loginSelectors.botaoSignup, mensagem)
}

}

export default new LoginPage()