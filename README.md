# ☕ Café da Esquina - Site Institucional

> **Projeto da disciplina:** Padrões Web Low-code No-code
---

## 📋 Sobre o Projeto

Site institucional para o **Café da Esquina**, uma padaria e café artesanal que precisa de presença digital para:
- 🥖 Divulgar produtos e cardápio
- ⏰ Informar horários de funcionamento
- 📍 Facilitar contato e localização
- 💬 Receber mensagens de clientes

---

## 🎯 Solução Implementada

**Abordagem Híbrida:**
- **Front-end:** HTML5 + CSS3 + JavaScript ES6+ (código puro modular)
- **Back-end:** Airtable (plataforma no-code visual)

**Por que esta escolha?**
- ✅ Total controle sobre design e funcionalidades
- ✅ Performance superior (sem frameworks pesados)
- ✅ Cliente atualiza conteúdo facilmente (Airtable)
- ✅ Custo zero de hospedagem (GitHub Pages, Netlify, Vercel)
- ✅ Código profissional e escalável

---

## 📁 Estrutura do Projeto

```
📦 Padrões Web Low-code No-code/
│
├── 📄 index.html              # Página principal (HTML5 semântico)
│
├── 📂 css/
│   └── styles.css             # Estilos completos (Design Tokens, Grid, Flexbox)
│
├── 📂 js/
│   ├── config.js              # Configurações (Airtable, horários, produtos fallback)
│   ├── main.js                # Inicialização de todos os módulos
│   └── 📂 modules/
│       ├── scroll-reveal.js   # Animações Intersection Observer
│       ├── menu.js            # Cardápio dinâmico + filtros
│       ├── horarios.js        # Cálculo de status aberto/fechado
│       ├── formulario.js      # Validação + integração Airtable
│       ├── navigation.js      # Menu hamburger responsivo
│       └── utils.js           # Funções utilitárias
│
├── 📄 README.md               # Documentação principal (este arquivo)
├── 📄 RELATORIO.md            # Relatório técnico completo (Parte Teórica)
└── 📄 ROTEIRO-VIDEO.md        # Roteiro para vídeo pitch
```

---

## ✨ Funcionalidades

### 1. Hero Section
- Apresentação visual impactante
- Chamadas para ação (CTA)
- Background gradient animado

### 2. Sobre o Negócio
- História e valores
- Animação reveal ao scroll
- Layout responsivo (Grid)

### 3. Cardápio Dinâmico ⭐
- **Integração Airtable API**
- Filtros por categoria (Salgados, Doces, Bebidas)
- Skeleton loading durante carregamento
- Fallback local se API falhar
- Cards com hover effect

### 4. Horários de Funcionamento ⏰
- Cálculo automático de status (aberto/fechado)
- Atualização em tempo real (a cada minuto)
- Destaque visual do dia atual
- Badge colorido (verde = aberto, vermelho = fechado)

### 5. Formulário de Contato 📧
- Validação client-side (HTML5 + JavaScript)
- Máscara de telefone automática
- Contador de caracteres
- **Envio para Airtable** (salva no banco de dados)
- Proteção anti-spam (honeypot)
- Feedback visual de sucesso/erro
- Acessível (ARIA attributes)

### 6. Extras
- WhatsApp flutuante
- Botão "voltar ao topo"
- Mapa do Google Maps (iframe)
- Ícones com emojis (sem dependências externas)

---

## 🎨 Padrões Web Aplicados

### HTML5 Semântico
```html
<header>  → Cabeçalho
<main>    → Conteúdo principal
<section> → Seções temáticas
<article> → Cards de produtos
<footer>  → Rodapé
<form>    → Formulário
```

**Benefícios:**
- 🔍 Melhor SEO (Google entende a estrutura)
- ♿ Acessibilidade (leitores de tela)
- 📱 Responsividade nativa

### CSS3 Moderno

**Design Tokens (Custom Properties):**
```css
:root {
  --cor-terra:     #6B3A2A;
  --cor-caramelo:  #C17F4A;
  --cor-creme:     #FDF6EC;
  --transicao:     .3s ease;
  --fonte-titulo:  'Playfair Display', serif;
  --fonte-corpo:   'Poppins', sans-serif;
}
```

**Técnicas:**
- CSS Grid para layouts complexos
- Flexbox para alinhamentos
- Media queries (mobile-first)
- Animações e transições suaves
- clamp() para tipografia fluida

### JavaScript ES6+ Modular

**Arquitetura:**
```javascript
// Importação de módulos
import { carregarCardapio } from './modules/menu.js';
import { initHorarios } from './modules/horarios.js';

// Uso de APIs modernas
const observer = new IntersectionObserver(/* ... */);
const res = await fetch(url, { headers });
const { records } = await res.json();
```

**Recursos utilizados:**
- ✅ ES6 Modules (import/export)
- ✅ Async/Await
- ✅ Fetch API
- ✅ Template Literals
- ✅ Arrow Functions
- ✅ Destructuring
- ✅ Intersection Observer API

---

## ♿ Acessibilidade (WCAG 2.1)

### Navegação por Teclado
- Tab através de todos os elementos interativos
- Skip link para pular navegação
- Focus visível em todos os elementos

### ARIA Attributes
```html
<button aria-expanded="false" aria-controls="nav-menu">
<div role="status" aria-live="polite">
<form aria-label="Formulário de contato">
<input aria-invalid="true" aria-describedby="email-erro">
```

### Outros
- Contraste de cores (WCAG AA)
- Labels descritivos
- Estados de erro visíveis
- Região live para leitores de tela

---

## 📱 Responsividade

**Testado em:**
- 📱 Mobile (320px, 375px, 414px)
- 📱 Tablet (768px, 1024px)
- 💻 Desktop (1366px, 1920px)

**Breakpoints:**
```css
@media (max-width: 768px) {
  /* Estilos mobile */
  .nav-menu { flex-direction: column; }
  .sobre-grid { grid-template-columns: 1fr; }
}
```

---

## 🔌 Integração com Airtable

### Configuração

1. Crie uma base no Airtable com duas tabelas:
   - **Cardápio** (campos: Nome, Categoria, Emoji, Tag, Preco, Descricao)
   - **Contatos** (campos: nome, email, telefone, mensagem, data, status)

2. Edite `js/config.js`:
```javascript
export const AIRTABLE = {
  token:   'patXXXXXXX',  // Personal Access Token
  baseId:  'appXXXXXXX',  // ID da base
  menuId:  'tblXXXXXXX',  // ID da tabela Cardápio
  contId:  'tblXXXXXXX',  // ID da tabela Contatos
  url:     'https://api.airtable.com/v0/'
};
```

### Endpoints Utilizados

**GET Cardápio:**
```
GET https://api.airtable.com/v0/{baseId}/{menuId}
Authorization: Bearer {token}
```

**POST Contato:**
```
POST https://api.airtable.com/v0/{baseId}/{contId}
Content-Type: application/json
Authorization: Bearer {token}

Body: {
  "fields": {
    "nome": "João",
    "email": "joao@email.com",
    "mensagem": "Olá!"
  }
}
```

---

## 🚀 Como Rodar Localmente

> **👉 Veja [SETUP.md](SETUP.md) para instruções detalhadas passo a passo**

### Quick Start (30 segundos)

1. Clone o repositório
2. Abra `index.html` com Live Server (clique direito → Open with Live Server)
3. Pronto! 🎉

### Opções de Servidor Local

**Opção 1: Live Server (VS Code)** ⭐ Recomendado
1. Instale a extensão "Live Server"
2. Clique com botão direito em `index.html`
3. Selecione "Open with Live Server"

**Opção 2: Python**
```bash
python -m http.server 8000
# Acesse http://localhost:8000
```

**Opção 3: Node.js**
```bash
npx http-server
# Acesse http://localhost:8080
```

**Por que precisa de servidor local?**
- ES6 Modules não funcionam com protocolo `file://`
- CORS do Airtable bloqueia requisições diretas

### Com ou Sem Airtable?

✅ **Com Airtable:** Seus dados em tempo real
- Copie `js/config.local.example.js` para `js/config.local.js`
- Adicione suas credenciais

✅ **Sem Airtable:** Funciona com dados de exemplo
- Site funciona mesmo sem configurar o Airtable
- Perfeito para demonstração ou teste

---

## 🎓 Entregáveis do Projeto

### ✅ 1. Parte Teórica (1,5 pontos)
- 📄 **RELATORIO.md** - Relatório completo em Markdown
- Converta para PDF antes de entregar

### ✅ 2. Parte Prática (3,5 pontos)
- 🌐 Site funcional (este projeto)
- 📸 Screenshots incluídos neste README (veja abaixo)
- 💻 Código fonte completo e documentado
- 🔌 Integração com Airtable funcionando
- 📝 README com instruções (este arquivo)

### ✅ 3. Vídeo Pitch (2,0 pontos)
- 📋 **ROTEIRO-VIDEO.md** - Roteiro completo para gravação
- 🎬 Vídeo de até 4 minutos (grave seguindo o roteiro)
- 📤 Upload no YouTube (não listado) ou Google Drive

---

## 📸 Screenshots

### Desktop
![Hero Section](docs/screenshots/hero-desktop.png)
*Hero section com gradient e chamada para ação*

![Cardápio](docs/screenshots/cardapio-desktop.png)
*Cardápio dinâmico com filtros funcionais*

### Mobile
![Mobile Menu](docs/screenshots/mobile-menu.png)
*Menu hamburger responsivo*

![Mobile Cards](docs/screenshots/mobile-cards.png)
*Cards de produtos adaptados para mobile*

---

## 🔧 Customizações Possíveis

### Cores (Design Tokens)
Edite `css/styles.css`:
```css
:root {
  --cor-terra:     #SEU-HEX;
  --cor-caramelo:  #SEU-HEX;
  --cor-creme:     #SEU-HEX;
}
```

### Horários
Edite `js/config.js`:
```javascript
export const HORARIOS = [
  { dia:'Segunda-feira', abre:'06:00', fecha:'18:00', js:1 },
  // ...
];
```

### Produtos Fallback
Edite `js/config.js`:
```javascript
export const PRODUTOS_FALLBACK = [
  { nome:'Produto', cat:'salgado', emoji:'🥖', ... },
];
```

---

## 📦 Tecnologias Utilizadas

| Tecnologia | Uso | Categoria |
|------------|-----|-----------|
| HTML5 | Estrutura semântica | Front-end |
| CSS3 | Estilos e layouts | Front-end |
| JavaScript ES6+ | Interatividade e lógica | Front-end |
| Airtable | Banco de dados visual | No-code |
| Fetch API | Requisições HTTP | Web API |
| Intersection Observer | Animações scroll | Web API |
| Google Fonts | Tipografia | Recurso externo |
| Google Maps | Mapa de localização | Widget |

---

## 🎯 Diferenciais do Projeto

1. ✅ **Código 100% modular** (fácil manutenção)
2. ✅ **Zero dependências** externas (sem jQuery, Bootstrap, etc)
3. ✅ **Performance otimizada** (< 2s para interatividade completa)
4. ✅ **Acessível** (WCAG 2.1 AA)
5. ✅ **Responsivo** (mobile-first)
6. ✅ **Integração no-code** (Airtable)
7. ✅ **Código limpo** e bem documentado
8. ✅ **Fallback robusto** (funciona mesmo se API falhar)

---

## 📚 Aprendizados

### Técnicos
- Modularização de JavaScript com ES6 Modules
- Integração de APIs REST com autenticação
- Implementação de Web APIs nativas (Intersection Observer, Fetch)
- CSS Grid e Flexbox para layouts complexos
- Práticas de acessibilidade web

### Conceituais
- Arquitetura de software front-end
- Separação de responsabilidades (SoC)
- Progressive enhancement
- Mobile-first design
- Combinação estratégica de código + no-code

---

## 🐛 Troubleshooting

### Erro: CORS
**Problema:** Não carrega dados do Airtable
**Solução:** Use servidor local (não abra arquivo diretamente)

### Erro: Módulos não carregam
**Problema:** "Cannot use import statement outside a module"
**Solução:** Certifique-se que o script tem `type="module"`:
```html
<script type="module" src="js/main.js"></script>
```

### Filtros não funcionam
**Problema:** Produtos não filtram por categoria
**Solução:** Verifique se os valores `data-filtro` batem com as categorias em `config.js`

---

## 📞 Contato

**Aluno:** [Seu Nome]
**E-mail:** [seu.email@exemplo.com]
**GitHub:** [github.com/seu-usuario]
**LinkedIn:** [linkedin.com/in/seu-perfil]

---

## 📄 Licença

Este projeto foi desenvolvido para fins acadêmicos como parte da disciplina **Padrões Web Low-code No-code**.

---

**⭐ Se este projeto te ajudou, deixe uma estrela no repositório!**
# cafe-on-the-corner
