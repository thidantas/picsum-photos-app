## 📸 Picsum Photos App

Este projeto é uma aplicação mobile desenvolvida em **React Native** (com **Expo**). O objetivo central é consumir a API pública do Lorem Picsum para gerenciamento e visualização de imagens, com foco em habilidades técnicas, estrutura e boas práticas de código.

---

### 🎯 Contexto do Desafio

O desafio visava avaliar a capacidade de desenvolver uma solução completa, desde a arquitetura de código até a manipulação de dados em cache.

**Objetivo:** Desenvolver um aplicativo que consuma a API existente e permita visualizar imagens aleatórias, navegar por uma lista de imagens e salvá-las para visualização offline.

**Requisitos Funcionais:**

1.  **Tela Inicial (Home):**
    - Exibir uma imagem aleatória.
    - Botão para carregar uma nova imagem.
    - Botão para salvar offline.
2.  **Tela de Listagem de Imagens:**
    - Exibir uma _grid_ de imagens com rolagem vertical.
    - Carregar novas imagens via _scroll_ infinito (_lazy loading_).
    - Ao clicar na imagem, exibi-lá em tela cheia com um botão para salvar offline.
3.  **Tela de Imagens Salvas:**
    - Exibir uma _grid_ com todas as imagens salvas.
    - Ao clicar na imagem, exibi-lá em tela cheia com um botão de excluir.

---

### 🛠️ Tecnologias e Dependências Principais

O desenvolvimento desta aplicação contou com as seguintes bibliotecas e ferramentas essenciais:

- **Framework:** **Expo** & **React Native**
- **Linguagem & Compilação:** **TypeScript**
- **Gerenciador de Dependências:** **Yarn**
- **Estilização & Design System:** **Restyle**
- **Gerenciamento de Estado:** **Zustand**
- **Requisições HTTP:** **Axios**
- **Persistência de Dados Local:** **React Native Async Storage**

---

### 🚀 Como Executar o Aplicativo

Siga os passos abaixo para clonar o projeto e executá-lo localmente:

#### 1. Pré-requisitos

Certifique-se de ter o **Node.js** e o **Yarn** instalados em sua máquina.

#### 2. Instalação das Dependências

Navegue até o diretório do projeto e utilize o Yarn para instalar todas as dependências:

```bash
yarn install
```

#### 3. Execução do Projeto

O projeto utiliza o Expo. Inicie o bundler com o comando:

```bash
yarn start
```

#### 4. Testando no Dispositivo

Você pode testar o aplicativo em um emulador ou dispositivo físico utilizando o aplicativo Expo Go, disponível na App Store e Google Play.

Após executar o comando, o terminal exibirá um QR Code. Você pode executar o aplicativo de duas formas:

Emulador/Simulador: Pressione a (para Android) ou i (para iOS) no terminal.

Dispositivo Físico: Use o aplicativo Expo Go em seu celular para escanear o QR Code e carregar o projeto.

---

### 🧱 Arquitetura e Estrutura do Projeto

O projeto segue um padrão rigoroso de **camadas de responsabilidade**, buscando a máxima componentização e a adesão aos princípios de **Responsabilidade Única (SRP)**.

A estrutura de pastas reflete as seguintes camadas arquiteturais:

| Camada     | Descrição                                                                                                            |
| :--------- | :------------------------------------------------------------------------------------------------------------------- |
| `api`      | Configuração central para o sistema de endpoints e cliente HTTP do projeto.                                          |
| `domain`   | Centraliza serviços de chamadas, tratamentos de dados e a implementação de _use cases_ (regras de negócio).          |
| `theme`    | Contém a configuração base do **Design System**, utilizando **Restyle** para personalização e tipagem de temas.      |
| `core`     | Abriga os **componentes base** globais e reutilizáveis do projeto.                                                   |
| `hooks`    | Centraliza todos os _custom hooks_ (hooks globais) que encapsulam lógicas de reatividade.                            |
| `services` | Centraliza as lógicas de serviços globais locais, como **Async Storage** e a configuração do _store_ do **Zustand**. |
| `types`    | Dedicada a tipos e interfaces globais ao projeto.                                                                    |
| `utils`    | Armazena funções auxiliares (_helpers_) de uso geral no desenvolvimento.                                             |

---

### ✨ Componentização e Princípios SRP

O projeto foi desenvolvido com foco na **responsabilidade única**, resultando em uma estrutura altamente componentizada e modular, facilitando a manutenção e a escalabilidade.

---

### 🎬 Preview do Aplicativo

|                   Captura de Tela 1                    |                       Captura de Tela 2                       |                   Captura de Tela 3                    |
| :----------------------------------------------------: | :-----------------------------------------------------------: | :----------------------------------------------------: |
| ![Preview da Tela Home](./assets/images/preview-1.png) | ![Preview da Tela de listagem](./assets/images/preview-2.png) | ![Preview da Tela Home](./assets/images/preview-3.png) |

---

### 📂 Localização do Projeto no Google Drive

Para acessar o projeto completo, incluindo o código-fonte e o APK/build para testes, utilize o link de acesso público abaixo:

**[Link para a pasta do projeto no Google Drive](https://drive.google.com/file/d/1A521euys_yM7SqM8862Fl8oGVkkt3_Rd/view?usp=drive_link)**
