Feature: Testes gerais de dispositivos
  # Testes do arquivo cadastrar_dispositivo.cy.js

  Scenario: Cadastro de dispositivo
    Given que os dados necessários para cadastrar um dispositivo estão disponíveis
    When eu envio uma requisição POST para o endpoint de cadastro
    Then o dispositivo é cadastrado com sucesso
  # Testes do arquivo listar_dispositivos.cy.js

  Scenario: Listagem de dispositivos
    Given que o endpoint de listagem de dispositivos está acessível
    When eu envio uma requisição GET para o endpoint
    Then recebo uma lista de dispositivos
    And cada dispositivo contém um id único e um nome
    And dispositivos com dados adicionais possuem as propriedades esperadas

  Scenario: Validação de dispositivo específico
    Given que o endpoint de listagem de dispositivos está acessível
    When eu envio uma requisição GET para o endpoint
    Then encontro o dispositivo "Google Pixel 6 Pro" com as propriedades corretas
  # Testes do arquivo teste.cy.js

  Scenario: Estrutura básica de testes
    Given que o ambiente está configurado para testes
    When eu crio testes básicos
    Then os testes são executados corretamente
