# 🏁 Arrancada System

Sistema completo de gerenciamento de campeonatos de arrancada com React, Firebase e TailwindCSS.

## ✨ Features

- ✅ Autenticação com Firebase (Google + Email/Senha)
- ✅ Dashboard intuitivo para gerenciar campeonatos
- ✅ Sistema de pilotos com ranking automático
- ✅ Geração automática de rodadas (5 rodadas - Par x Ímpar)
- ✅ Registro de resultados e ranking em tempo real
- ✅ Shark Tank (sistema secundário de desafios)
- ✅ Compartilhamento via WhatsApp, Email e Link
- ✅ Sistema de permissões (Owner, Editor, Viewer)
- ✅ Histórico completo de campeonatos
- ✅ Interface moderna com tema escuro
- ✅ Totalmente responsivo (Mobile First)
- ✅ Animações suaves com Framer Motion
- ✅ Preparado para deploy na Vercel

## 🚀 Stack Tecnológico

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Backend/Database**: Firebase (Auth + Firestore)
- **Routing**: React Router v6
- **Animations**: Framer Motion
- **Notifications**: React Hot Toast
- **Icons**: Lucide React

## 📋 Pré-requisitos

- Node.js >= 18.0.0
- npm >= 9.0.0
- Conta Firebase (para configuração)

## 🔧 Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/arrancada-system.git
cd arrancada-system
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o Firebase:
   - Crie um projeto no [Firebase Console](https://console.firebase.google.com)
   - Copie as credenciais do projeto
   - Crie um arquivo `.env` na raiz do projeto (veja `.env.example`)
   - Preencha as variáveis com suas credenciais do Firebase

4. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

5. Acesse `http://localhost:3000` no seu navegador

## 📁 Estrutura de Pastas

```
src/
├── components/          # Componentes reutilizáveis
├── pages/              # Páginas da aplicação
├── hooks/              # Custom hooks
├── contexts/           # React Contexts
├── firebase/           # Configuração do Firebase
├── services/           # Serviços de API/Database
├── routes/             # Configuração de rotas
├── utils/              # Funções utilitárias
├── styles/             # Estilos globais
├── App.jsx             # Componente raiz
└── main.jsx            # Ponto de entrada
```

## 🎯 Funcionalidades

### 📊 Dashboard
- Listar campeonatos do usuário
- Criar novos campeonatos
- Buscar campeonatos
- Deletar campeonatos
- Acessar campeonatos existentes

### 🏆 Campeonatos
- Adicionar e remover pilotos
- Mover pilotos para cima/baixo no ranking
- Gerar rodadas automaticamente
- Registrar resultados
- Visualizar ranking em tempo real

### 🎲 Geração de Rodadas

O sistema gera 5 rodadas automaticamente com a seguinte regra:
- **Rodada 1**: Par x Ímpar
- **Rodada 2**: Ímpar x Par
- **Rodada 3**: Par x Ímpar
- **Rodada 4**: Ímpar x Par
- **Rodada 5**: Par x Ímpar

Exemplo com 4 pilotos:
```
Rodada 1:
- Elias (2º) x Rafael (1º)
- Carlos (4º) x João (3º)

Rodada 2:
- Rafael (1º) x Elias (2º)
- João (3º) x Carlos (4º)
```

### 👥 Permissões
- **Owner**: Acesso total, controla permissões
- **Editor**: Pode editar pilotos e rodadas
- **Viewer**: Apenas visualização

### 🔗 Compartilhamento
- Copiar link de compartilhamento
- Compartilhar no WhatsApp
- Compartilhar por email
- Criar convites para usuários

## 🔐 Segurança

### Regras Firestore
```
- Usuários só acessam campeonatos com permissão
- Owner controla todas as permissões
- Viewer tem apenas acesso de leitura
- Editor pode editar pilotos e rodadas
- Todas as operações rastreadas
```

## 🚀 Deploy na Vercel

1. Faça push para seu repositório GitHub:
```bash
git push origin main
```

2. Acesse [Vercel](https://vercel.com) e importe o repositório

3. Configure as variáveis de ambiente:
   - Adicione todas as variáveis do `.env` nas configurações da Vercel

4. Deploy automático na branch `main`

## 📱 Responsividade

O aplicativo é totalmente responsivo:
- ✅ Mobile (até 640px)
- ✅ Tablet (641px - 1024px)
- ✅ Desktop (1025px+)

Otimizado para:
- iPhone, Android
- iPad, Tablets
- Desktops e Laptops

## 🎨 Tema Escuro

O aplicativo utiliza tema escuro por padrão com:
- Cores personalizadas via TailwindCSS
- Transições suaves
- Glassmorphism leve
- Animações fluidas

## 📊 Regras de Negócio

### Ranking
- Ordenado por pontos (descendente)
- Desempate por vitórias (descendente)
- Posição automática

### Pontos
- Cada vitória = 1 ponto
- Confrontos registram vitórias e derrotas
- Histórico rastreado

### Shark Tank
- Lista separada de pilotos
- Desafiam ranking principal
- Movimentação automática
- Histórico de desafios

## 🐛 Troubleshooting

### Firebase não conecta
- Verifique as credenciais no `.env`
- Confirme que o projeto está ativo no Firebase Console
- Verifique as regras de segurança do Firestore

### Erro de CORS
- Configure as URLs autorizadas no Firebase Console
- Adicione sua URL de deploy às origens permitidas

### Componentes não carregam
- Limpe o cache do navegador
- Verifique o console para erros específicos
- Reinstale as dependências: `npm install`

## 📞 Suporte

Para dúvidas ou sugestões, abra uma issue no repositório.

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🙏 Créditos

Desenvolvido com ❤️ para a comunidade de arrancada.

---

**Made with React + Firebase + TailwindCSS**
