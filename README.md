# Portfólio Profissional — Linandra Ribeiro

Catálogo digital moderno, responsivo e seguro para divulgação e encomendas de **Brownies Artesanais**.

## Tecnologias Utilizadas
- **React 18** + **TypeScript**
- **Vite** (build rápido e otimizado)
- **Tailwind CSS** (design responsivo Mobile First)
- **Lucide React** (ícones leves e modernos)
- **Vercel** (hospedagem com HTTPS e cabeçalhos de segurança)

---

## 1. Execução Local

### Pré-requisitos
- Node.js 18+ instalado

### Passo a passo
1. Extraia o projeto e abra a pasta no terminal.
2. Copie o arquivo `.env.example` para `.env` e preencha o número do WhatsApp:
   ```bash
   cp .env.example .env
   ```
   *(No Windows PowerShell: `Copy-Item .env.example .env`)*
3. Instale as dependências:
   ```bash
   npm install
   ```
   > **Dica para Windows PowerShell:** se houver bloqueio de script (`npm.ps1`), use `npm.cmd install` e `npm.cmd run dev`.
4. Inicie o servidor local:
   ```bash
   npm run dev
   ```
5. Acesse `http://localhost:5173`.

---

## 2. Publicação na Vercel

1. Suba o projeto para um repositório no **GitHub** (verifique se o arquivo `.env` **NÃO** está sendo enviado — o `.gitignore` já o protege).
2. Acesse [vercel.com](https://vercel.com), clique em **Add New Project** e importe o repositório.
3. Em **Environment Variables**, adicione:
   - `VITE_WHATSAPP_NUMBER` = `5591999999999` *(substitua pelo número real, apenas dígitos)*
   - `VITE_CONTACT_EMAIL` = *(opcional)*
   - `VITE_INSTAGRAM_URL` = *(opcional)*
4. Clique em **Deploy**. O `vercel.json` já aplica automaticamente HTTPS, CSP, HSTS, X-Frame-Options e roteamento para a página 404 personalizada.

---

## 3. Como Atualizar Serviços, Textos e Foto

Toda a manutenção fica centralizada em **`src/config/portfolio.ts`**:
- **Foto profissional:** coloque a imagem na pasta `public/` (ex.: `public/linandra.jpg`) e defina `photoUrl: '/linandra.jpg'`.
- **Fotos dos produtos:** coloque as imagens em `public/brownies/` com os nomes `brownie-tradicional.jpg`, `caixa-presenteavel.jpg` e `mini-brownies-eventos.jpg`. Cada caminho pode ser ajustado em `imageUrl` no produto correspondente em `src/config/portfolio.ts`.
- **Sabores e opções de Brownie:** edite o array `brownie.products`.
- **Disponibilidade, região e entregas:** edite `brownie.availability`, `brownie.serviceArea` e `brownie.deliveryModes`.
- **Número de WhatsApp:** altere apenas a variável `VITE_WHATSAPP_NUMBER` no painel da Vercel (e faça um redeploy).

---

## 4. Checklist de Segurança Implementado
- [x] Site 100% público e somente leitura (sem banco de dados e sem autenticação desnecessária).
- [x] Zero dados sensíveis, CPF, endereço residencial ou credenciais no código-fonte.
- [x] `.env` protegido no `.gitignore`.
- [x] Sanitização de entradas (`src/utils/security.ts`) e proteção anti-spam (*honeypot* + rate-limit no cliente).
- [x] Cabeçalhos HTTP de segurança no `vercel.json` (CSP, HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy, Permissions-Policy).
- [x] Links externos protegidos com `rel="noopener noreferrer"`.
- [x] Conformidade com minimização de dados da LGPD.
