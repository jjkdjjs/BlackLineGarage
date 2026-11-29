# BlackLine Garage

Website institucional desenvolvido para a BlackLine Garage, uma garagem especializada em estética automotiva, personalização de veículos e performance.

O projeto tem como objetivo apresentar os serviços oferecidos, divulgar projetos automotivos e facilitar o contato entre a empresa e seus possíveis clientes por meio de uma interface moderna e intuitiva.

## 1. Sobre o projeto

O BlackLine Garage foi desenvolvido como um projeto acadêmico da disciplina de Implantação e Manutenção de Sistemas, com o propósito de aplicar conhecimentos de desenvolvimento web, organização de código, interface de usuário e versionamento.

O website apresenta informações sobre a empresa, seus serviços, pacotes, projetos realizados e canais de contato.

## 2. Objetivos

- Divulgar os serviços da BlackLine Garage.
- Apresentar projetos de personalização automotiva.
- Facilitar a navegação e o acesso às informações.
- Permitir que visitantes solicitem orçamentos.
- Desenvolver uma interface visual moderna e responsiva.

## 3. Funcionalidades

- **Página inicial:** apresentação da garagem, seus diferenciais e serviços em destaque.
- **Projetos:** galeria de projetos automotivos com filtros por categoria: Todos, Estética, Rodas e Performance.
- **Serviços:** apresentação dos serviços, pacotes e perguntas frequentes interativas.
- **Sobre:** informações sobre a história, os valores, a estrutura e a equipe.
- **Contato:** formulário para solicitação de orçamento, com informações do visitante e do veículo.
- **Integração com Formspree:** encaminhamento das solicitações enviadas pelo formulário.
- **Localização:** apresentação do endereço de referência e mapa integrado do Google Maps.

## 4. Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| React | Desenvolvimento da interface e componentes |
| JavaScript | Lógica e interatividade do sistema |
| HTML | Estrutura das páginas |
| CSS | Estilização e identidade visual |
| CSS Modules | Organização dos estilos por componente e página |
| Vite | Ambiente de desenvolvimento e compilação |
| Formspree | Recebimento das solicitações do formulário |
| Git e GitHub | Versionamento e armazenamento do código |

## 5. Estrutura do projeto

```text
BlackLineGarage/
│
├── public/
│   ├── favicon.svg
│   └── icons.svg
│
├── src/
│   ├── assets/
│   │   └── Imagens e recursos visuais
│   │
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Header.module.css
│   │   ├── Footer.jsx
│   │   └── Footer.module.css
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Home.module.css
│   │   ├── Projetos.jsx
│   │   ├── Projetos.module.css
│   │   ├── Servicos.jsx
│   │   ├── Servicos.module.css
│   │   ├── Sobre.jsx
│   │   ├── Sobre.module.css
│   │   ├── Contato.jsx
│   │   └── Contato.module.css
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── vercel.json
└── README.md
```

## 6. Como executar o projeto

### Pré-requisitos

Antes de iniciar, é necessário ter instalado:

- Node.js
- npm
- Visual Studio Code (recomendado)

### 6.1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 6.2. Entrar na pasta do projeto

```bash
cd BlackLineGarage
```

### 6.3. Instalar as dependências

```bash
npm install
```

### 6.4. Executar o projeto

```bash
npm run dev
```

Após executar o comando, o Vite disponibilizará um endereço local no terminal para acessar o website pelo navegador.

## 7. Outros comandos

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o ambiente de desenvolvimento |
| `npm run build` | Gera a versão de produção |
| `npm run preview` | Visualiza localmente a versão compilada |
| `npm run lint` | Executa a análise estática do código |

## 8. Banco de dados

Na versão atual, o projeto não utiliza um banco de dados próprio.

As informações dos serviços, pacotes e projetos estão definidas diretamente nos arquivos do código-fonte. O formulário de contato utiliza o serviço externo Formspree para receber as solicitações dos visitantes.

Como o sistema possui finalidade institucional e não conta com funcionalidades de cadastro de usuários, gerenciamento de clientes ou agendamentos, a utilização de um banco de dados próprio não é necessária nesta versão.

## 9. Prototipagem UX/UI

O projeto possui uma proposta visual desenvolvida no Figma, utilizada como referência para a organização e identidade visual das páginas.

**Acessar o protótipo no Figma:**

https://www.figma.com/design/IOREaHstB6h4rabn7a4xN5/BlackLine-Garage?node-id=0-1&t=MAo36ePCvyuatJwV-1

## 10. Desenvolvimento acadêmico

**Instituição:** Escola de Educação Básica Osvaldo Cruz

**Aluna:** Camila Medeiros da Silva

**Turma:** 3°1

**Disciplina:** Implantação e Manutenção de Sistemas

**Professor:** Bruno Schmitz da Silva

---

Desenvolvido como projeto acadêmico, aplicando conhecimentos de desenvolvimento web, organização de sistemas e criação de interfaces digitais.