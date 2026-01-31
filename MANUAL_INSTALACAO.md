# Manual de Instalação e Configuração - ProCamburi Connect

Este documento descreve o que foi feito para analisar a aplicação e configurá-la para execução na porta 8989.

---

## 1. Análise da Aplicação

### 1.1 Visão Geral

O **ProCamburi Connect** é um site institucional da empresa **ProCamburi Telecom e Serviços**, desenvolvido com tecnologias modernas de front-end.

### 1.2 Stack Tecnológica

| Tecnologia | Descrição |
|------------|-----------|
| **React 18** | Biblioteca para construção da interface |
| **Vite 5** | Build tool e servidor de desenvolvimento |
| **TypeScript** | Linguagem com tipagem estática |
| **Tailwind CSS** | Framework de estilização utilitária |
| **shadcn/ui** | Componentes de UI acessíveis |
| **React Router** | Roteamento de páginas |
| **React Query** | Gerenciamento de estado assíncrono |
| **Lucide React** | Biblioteca de ícones |

### 1.3 Estrutura do Projeto

```
procamburi-connect/
├── src/
│   ├── components/      # Componentes reutilizáveis
│   │   ├── Header.tsx   # Cabeçalho e navegação
│   │   ├── Hero.tsx     # Seção principal
│   │   ├── Services.tsx # Serviços oferecidos
│   │   ├── Brands.tsx   # Marcas parceiras
│   │   ├── About.tsx    # Sobre a empresa
│   │   ├── Projects.tsx # Projetos/portfólio
│   │   ├── Contact.tsx  # Formulário de contato
│   │   ├── Footer.tsx   # Rodapé
│   │   ├── WhatsAppButton.tsx  # Botão flutuante WhatsApp
│   │   └── ui/          # Componentes shadcn/ui
│   ├── pages/
│   │   ├── Index.tsx    # Página principal
│   │   └── NotFound.tsx # Página 404
│   ├── App.tsx
│   └── main.tsx
├── public/
├── index.html
├── package.json
└── vite.config.ts
```

### 1.4 Funcionalidades

- **Landing page institucional** com seções de serviços, marcas parceiras, sobre, projetos e contato
- **Integração WhatsApp** via botão flutuante
- **SEO** configurado com React Helmet Async (meta tags, título, descrição)
- **Foco de negócio**: redes de computadores, CFTV, câmeras de segurança, Starlink, Ubiquiti, Intelbras, controle de acesso no Vale do Paraíba

---

## 2. Alterações Realizadas

### 2.1 Configuração da Porta

**Arquivo modificado:** `vite.config.ts`

**Alteração:** A porta do servidor de desenvolvimento foi alterada de `8080` para `8989`.

```typescript
// Antes
server: {
  host: "::",
  port: 8080,
},

// Depois
server: {
  host: "::",
  port: 8989,
},
```

### 2.2 Instalação de Dependências

Foi executado `npm install` para garantir que todas as dependências do `package.json` estejam instaladas no diretório `node_modules`.

---

## 3. Como Iniciar a Aplicação

### 3.1 Pré-requisitos

- **Node.js** instalado (recomendado: versão LTS)
- **npm** (incluído com Node.js)

### 3.2 Passos

1. **Abra o terminal** e navegue até o diretório do projeto:
   ```bash
   cd /caminho/para/procamburi-connect
   ```

2. **Instale as dependências** (se ainda não instalou):
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Acesse a aplicação** no navegador:
   - Local: http://localhost:8989/
   - Na rede: use o endereço IP mostrado no terminal (ex.: http://10.10.10.2:8989/)

### 3.3 Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia o servidor de desenvolvimento (porta 8989) |
| `npm run build` | Gera a build de produção |
| `npm run build:dev` | Gera a build em modo desenvolvimento |
| `npm run preview` | Visualiza a build de produção localmente |
| `npm run lint` | Executa o linter ESLint |

---

## 4. Executando em Outra Porta

Se precisar rodar em uma porta diferente sem alterar o arquivo de configuração:

```bash
npm run dev -- --port 3000
```

---

## 5. Notas

- O servidor usa `host: "::"` para aceitar conexões em todas as interfaces de rede (localhost e IP da máquina)
- O projeto foi criado com [Lovable](https://lovable.dev)
- Há 8 vulnerabilidades reportadas pelo `npm audit` (4 moderadas, 4 altas). Para corrigir: `npm audit fix`
