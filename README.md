# Cypress Automation Portfolio

Projeto de automação de testes E2E utilizando Cypress.

## Tecnologias utilizadas

- Cypress
- JavaScript
- Allure Report
- Page Objects
- Fixtures
- Git/GitHub

## Instalação

Clone o projeto:
git clone https://github.com/ReFGomes/cypress-automation-portfolio.git

Entre na pasta:
cd cypress-automation-portfolio

Instale as dependências:
npm install

## Executando os testes

Modo interface:
npx cypress open

Modo headless:
npx cypress run

## Relatório Allure

Gerar relatório:
npx allure generate allure-results --clean -o allure-report

Abrir relatório:
npx allure open allure-report

## Estrutura do projeto

cypress/
├── e2e
├── fixtures
├── pages
├── selectors
└── support

## Cenários automatizados

- Cadastro de usuário
- Login
- Carrinho
- Validações de erro
- Fluxos E2E

## Evidências

- Screenshots automáticos
- Vídeos automáticos
- Relatórios Allure

## Autor

Renan Gomes