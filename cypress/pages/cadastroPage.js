import { cadastroSelectors } from '../selectors/cadastroSelectors'

class CadastroPage {
  preencherFormularioCadastro(usuario) {
    cy.selecionarRadio(cadastroSelectors.radioMr)
    cy.digitar(cadastroSelectors.inputSenha, usuario.senha)
    cy.get(cadastroSelectors.selectDia).select(usuario.dia)
    cy.get(cadastroSelectors.selectMes).select(usuario.mes)
    cy.get(cadastroSelectors.selectAno).select(usuario.ano)
    cy.get(cadastroSelectors.checkboxNewsletter).check()
    cy.get(cadastroSelectors.checkboxOffers).check()
    cy.digitar(cadastroSelectors.inputFirstName, usuario.firstName)
    cy.digitar(cadastroSelectors.inputLastName, usuario.lastName)
    cy.digitar(cadastroSelectors.inputCompany, usuario.empresa)
    cy.digitar(cadastroSelectors.inputAddress, usuario.endereco)
    cy.get(cadastroSelectors.selectCountry).select(usuario.pais)
    cy.digitar(cadastroSelectors.inputState, usuario.estado)
    cy.digitar(cadastroSelectors.inputCity, usuario.cidade)
    cy.digitar(cadastroSelectors.inputZipcode, usuario.cep)
    cy.digitar(cadastroSelectors.inputMobileNumber, usuario.telefone)
  }

  clicarCriarConta() {
    cy.clicarValidar(cadastroSelectors.botaoCreateAccount, 'Account Created!')
  }

  validarContaCriada() {
    cy.get(cadastroSelectors.textoContaCriada)
      .should('be.visible')
      .and('contain.text', 'Account Created!')
  }

  clicarContinuar(usuario) {
    cy.clicarValidar(cadastroSelectors.botaoContinue, `Logged in as ${usuario.nome}`)
  }

}

export default new CadastroPage()