# Gerador de Tabela Verdade

Um site interativo para gerar tabelas verdade com múltiplas portas lógicas e variáveis.

## Funcionalidades

- **Múltiplas Variáveis**: Suporte para 2 a 5 variáveis (A, B, C, D, E)
- **Portas Lógicas**: AND, OR, NOR, XOR, NXOR, NAND
- **Seleção Múltipla**: Possibilidade de selecionar várias portas simultaneamente
- **Comparação**: Visualize diferentes operações lógicas lado a lado
- **Interface Intuitiva**: Design responsivo e fácil de usar
- **Legenda**: Explicações das operações de cada porta lógica

## Como Usar

1. Selecione o número de variáveis desejado (2 a 5)
2. Marque as portas lógicas que deseja comparar
3. Clique em "Gerar Tabela"
4. Visualize a tabela verdade com todas as combinações possíveis

## Tecnologias

- HTML5
- CSS3
- JavaScript (Vanilla)

## Estrutura do Projeto

```
├── index.html      # Página principal
├── style.css       # Estilos CSS
├── script.js       # Lógica JavaScript
└── README.md       # Documentação
```

## Portas Lógicas Suportadas

- **AND**: Retorna 1 apenas quando todas as entradas são 1
- **OR**: Retorna 1 quando pelo menos uma entrada é 1
- **NOR**: Retorna 1 apenas quando todas as entradas são 0
- **XOR**: Retorna 1 quando há um número ímpar de entradas 1
- **NXOR**: Retorna 1 quando há um número par de entradas 1
- **NAND**: Retorna 0 apenas quando todas as entradas são 1

## Instalação

1. Clone o repositório
2. Abra o arquivo `index.html` em qualquer navegador web
3. Não são necessárias dependências adicionais

## Licença

Este projeto é de código aberto e está disponível sob a licença MIT.

