# 🎉 Arrancada System - Guia Completo

## ✨ Bem-vindo!

O **Arrancada System** é um sistema completo de gerenciamento de campeonatos de arrancada construído com as melhores tecnologias modernas.

## 🚀 Iniciar Rápido

### 1. Clone e Configure

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/arrancada-system.git
cd arrancada-system

# Instalar dependências
npm install

# Copiar configuração de ambiente
cp .env.example .env
```

### 2. Configurar Firebase

1. Vá para [Firebase Console](https://console.firebase.google.com)
2. Crie um novo projeto
3. Copie as credenciais
4. Preencha o arquivo `.env` (veja `FIREBASE_SETUP.md`)

### 3. Iniciar Desenvolvimento

```bash
npm run dev
```

Acesse `http://localhost:3000` 🎉

## 📋 O que está incluído?

### ✅ Autenticação Completa
- Login com Google
- Login com Email/Senha
- Registro de conta
- Persistência de sessão
- Logout seguro

### ✅ Dashboard Intuitivo
- Criar campeonatos
- Listar campeonatos
- Buscar campeonatos
- Deletar campeonatos
- Compartilhar campeonatos

### ✅ Gerenciamento de Pilotos
- Adicionar pilotos
- Remover pilotos
- Mover para cima/baixo
- Ranking automático
- Estatísticas completas (pontos, vitórias, derrotas)

### ✅ Sistema de Rodadas
- Gerar 5 rodadas automaticamente
- Padrão Par x Ímpar inteligente
- Confrontos automáticos
- Status de rodada

### ✅ Shark Tank
- Lista secundária de pilotos
- Desafios ao ranking principal
- Histórico de desafios

### ✅ Compartilhamento
- Link de compartilhamento
- Compartilhar no WhatsApp
- Compartilhar por Email
- Sistema de permissões

### ✅ Interface Moderna
- Tema escuro padrão
- Totalmente responsivo
- Mobile first
- Animações suaves
- Glassmorphism elegante

## 📁 Estrutura do Projeto

```
arrancada-system/
├── src/
│   ├── components/       # Componentes reutilizáveis
│   ├── pages/            # Páginas da aplicação
│   ├── hooks/            # Custom hooks
│   ├── contexts/         # Contexts de estado
│   ├── firebase/         # Configuração Firebase
│   ├── services/         # Serviços de API
│   ├── routes/           # Rotas da aplicação
│   ├── utils/            # Funções utilitárias
│   ├── styles/           # Estilos globais
│   ├── App.jsx           # Componente raiz
│   └── main.jsx          # Ponto de entrada
├── public/               # Arquivos estáticos
├── package.json          # Dependências
├── vite.config.js        # Configuração Vite
├── tailwind.config.js    # Configuração TailwindCSS
├── postcss.config.js     # Configuração PostCSS
├── .env.example          # Variáveis de ambiente (exemplo)
├── .gitignore            # Arquivos ignorados
├── README.md             # Documentação principal
├── ROADMAP.md            # Plano de desenvolvimento
├── CONTRIBUTING.md       # Guia de contribuição
├── DEVELOPMENT.md        # Guia de desenvolvimento
├── FIREBASE_SETUP.md     # Configuração Firebase
└── LICENSE               # Licença MIT
```

## 🔑 Recursos Principais

### Dashboard
- Visão geral de todos os campeonatos
- Criar novo campeonato
- Buscar entre campeonatos
- Acessar campeonato existente

### Página de Campeonato
- **Abas**: Pilotos, Rodadas, Resultados, Shark Tank
- Gerenciar pilotos (adicionar, remover, mover)
- Gerar rodadas automaticamente
- Registrar resultados
- Visualizar Shark Tank

### Sistema de Ranking
- Ranking automático por pontos
- Desempate por vitórias
- Atualização em tempo real
- Animações ao atualizar

### Geração de Rodadas
O sistema gera 5 rodadas com padrão inteligente:
- Rodada 1: Par x Ímpar
- Rodada 2: Ímpar x Par
- Rodada 3: Par x Ímpar
- Rodada 4: Ímpar x Par
- Rodada 5: Par x Ímpar

## 🎮 Como Usar

### Criar um Campeonato
1. Clique em "Novo Campeonato"
2. Preencha nome e descrição
3. Clique em "Criar"

### Adicionar Pilotos
1. Entre em um campeonato
2. Clique em "Adicionar Piloto"
3. Digite o nome
4. Clique em "Adicionar"

### Gerar Rodadas
1. Tenha pelo menos 2 pilotos
2. Clique em "Gerar Rodadas"
3. Rodadas serão criadas automaticamente

### Registrar Resultados
1. Selecione uma rodada
2. Para cada confronto, clique em VS
3. Selecione o vencedor
4. Ranking atualiza automaticamente

## 🔐 Segurança

- Autenticação via Firebase
- Regras de Firestore para acesso
- Permissões por usuário
- Dados criptografados
- Sessão persistente

## 📱 Responsividade

Funciona perfeitamente em:
- ✅ iPhone (375px+)
- ✅ Android (360px+)
- ✅ iPad (768px+)
- ✅ Desktop (1024px+)

## 🚀 Deploy

### Na Vercel (Recomendado)

1. Push para GitHub
2. Conectar repositório na Vercel
3. Adicionar variáveis de ambiente
4. Deploy automático

Veja `vercel.json` para configuração.

### Deploy Local
```bash
npm run build
npm run preview
```

## 🛠️ Tecnologias Utilizadas

- **React 18** - Interface de usuário
- **Vite 5** - Build tool rápido
- **Firebase 10** - Backend e banco de dados
- **TailwindCSS 3** - Estilos
- **React Router 6** - Roteamento
- **Framer Motion** - Animações
- **React Hot Toast** - Notificações
- **Lucide React** - Ícones

## 📚 Documentação

- [README.md](./README.md) - Documentação principal
- [DEVELOPMENT.md](./DEVELOPMENT.md) - Guia de desenvolvimento
- [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) - Configuração Firebase
- [CONTRIBUTING.md](./CONTRIBUTING.md) - Guia de contribuição
- [ROADMAP.md](./ROADMAP.md) - Plano futuro

## 🐛 Reportar Problemas

1. Abra uma issue descrevendo o problema
2. Inclua passos para reproduzir
3. Anexe screenshots se possível
4. Mencione seu ambiente (OS, navegador, versão Node)

## 💡 Sugestões

Tem uma ideia? Abra uma issue com a tag `enhancement`!

## 🤝 Contribuir

Quer ajudar? Veja [CONTRIBUTING.md](./CONTRIBUTING.md)

## 📄 Licença

Este projeto está sob a licença MIT. Veja [LICENSE](./LICENSE)

## ❓ FAQ

**P: Como obtenho as credenciais do Firebase?**
R: Veja [FIREBASE_SETUP.md](./FIREBASE_SETUP.md)

**P: Como faço deploy?**
R: Veja [README.md](./README.md)

**P: Preciso de ajuda para configurar?**
R: Abra uma issue ou consulte a documentação

**P: Posso usar em produção?**
R: Sim! Mas recomenda-se testar bem antes

**P: Como faço backup dos dados?**
R: Use o backup automático do Firebase

## 🙏 Agradecimentos

Obrigado a todos que contribuem e usam o Arrancada System!

## 📞 Contato

- Abra uma issue no repositório
- Verifique a documentação
- Consulte FAQ

---

**Pronto para começar?** 🚀

```bash
npm install && npm run dev
```

Happy coding! 💻

---

**Versão**: 1.0.0  
**Última atualização**: 07/05/2024  
**Status**: ✅ Produção
