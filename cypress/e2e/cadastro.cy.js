import loginPage from '../pages/loginPage'
import cadastroPage from '../pages/cadastroPage'
import { cadastroSelectors } from '../selectors/cadastroSelectors'

describe('Cadastro', () => {

  beforeEach(() => {
    cy.acessarHome()
    loginPage.acessarTelaLogin()
  })

  it('Deve cadastrar novo usuário e testa-lo', () => {
    cy.fixture('usuario').then((usuario) => {
      usuario.email = `renan${Date.now()}@teste.com`

        loginPage.preencherSignup(usuario.nome, usuario.email)
        loginPage.acessarTelaCadastro()
        cadastroPage.preencherFormularioCadastro(usuario)
        cadastroPage.clicarCriarConta()
        cadastroPage.clicarContinuar(usuario)
        loginPage.deslogar()
        loginPage.preencherLogin(usuario.email, usuario.senha)
        loginPage.clicarLogar(`Logged in as ${usuario.nome}`)
      })
    })

  it('Deve exibir erro ao tentar logar com senha inválida', () => {
    cy.fixture('usuario').then((usuario) => {

      loginPage.preencherLogin('usuario_inexistente@teste.com', 'senhaErrada123')
      loginPage.clicarLogar('Your email or password is incorrect!')
    })
  })

  it('Não deve permitir cadastro com email já existente', () => {
    cy.fixture('usuario').then((usuario) => {
      usuario.email = `renan${Date.now()}@teste.com`

        //Primeiro cadastro
        loginPage.preencherSignup(usuario.nome, usuario.email)
        loginPage.acessarTelaCadastro()
        cadastroPage.preencherFormularioCadastro(usuario)
        cadastroPage.clicarCriarConta()
        cadastroPage.clicarContinuar(usuario)
        loginPage.deslogar()

        //Tentativa de novo cadastro
        loginPage.acessarTelaLogin()
        loginPage.preencherSignup(usuario.nome, usuario.email)
        loginPage.validarEmailExistente('Email Address already exist!')
    })
  })

})