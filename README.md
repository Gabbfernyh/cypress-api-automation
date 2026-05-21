# Cypress API Automation

## Objetivo Principal

Este projeto foi criado para automatizar testes de API utilizando o framework Cypress. Ele inclui testes básicos e avançados para validar endpoints RESTful, garantindo a qualidade e confiabilidade das respostas.

## O que foi feito

1. **Configuração do Projeto**:
   - Inicialização do projeto com `npm init -y`.
   - Instalação do Cypress como dependência de desenvolvimento.
   - Criação da estrutura básica de diretórios e arquivos para testes E2E.

2. **Arquivos de Teste**:
   - `cypress/e2e/teste.cy.js`: Estrutura básica com `describe` e `it` para implementação futura.
   - `cypress/e2e/cadastrar_dispositivo.cy.js`: Testes para validar o cadastro de dispositivos.
   - `cypress/e2e/listar_dispositivos.cy.js`: Testes para validar a listagem de dispositivos, incluindo múltiplos cenários.

3. **Arquivo Gherkin**:
   - `cypress/e2e/testes_gerais.feature`: Cenários de teste escritos em Gherkin para descrever os testes de forma legível.

4. **Configuração do Cypress**:
   - Arquivo `cypress.config.js` configurado para testes E2E com suporte a eventos de nó.

## Com o que foi feito

- **Linguagem**: JavaScript
- **Framework de Teste**: Cypress
- **Estrutura de Testes**: Gherkin para cenários descritivos

## Como executar os testes

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Abra a interface do Cypress:

   ```bash
   npm run cypress:open
   ```

3. Execute os testes em modo headless:

   ```bash
   npm run cypress:run
   ```

## Estrutura do Projeto

```
.
├── cypress/
│   ├── e2e/
│   │   ├── teste.cy.js
│   │   ├── cadastrar_dispositivo.cy.js
│   │   ├── listar_dispositivos.cy.js
│   │   └── testes_gerais.feature
│   ├── fixtures/
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── cypress.config.js
├── package.json
└── README.md
```
