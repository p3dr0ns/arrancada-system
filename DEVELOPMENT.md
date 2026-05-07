# Guia de Desenvolvimento - Arrancada System

## 🏗️ Arquitetura da Aplicação

### Frontend (React + Vite)
- Componentes reutilizáveis em `src/components/`
- Páginas em `src/pages/`
- Lógica customizada em `src/hooks/`
- Gerenciamento de estado com Context API em `src/contexts/`
- Serviços de API em `src/services/`
- Utilitários em `src/utils/`

### Backend (Firebase)
- Autenticação: Firebase Authentication
- Banco de dados: Cloud Firestore
- Armazenamento: Cloud Storage

## 🚀 Começar Desenvolvimento

### Requisitos
- Node.js >= 18.0.0
- npm >= 9.0.0
- Conta Firebase

### Setup Inicial

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/arrancada-system.git
cd arrancada-system

# Instalar dependências
npm install

# Copiar arquivo de ambiente
cp .env.example .env

# Preencher .env com credenciais do Firebase

# Iniciar desenvolvimento
npm run dev
```

## 📁 Estrutura de Arquivos

```
src/
├── components/          # Componentes reutilizáveis
│   ├── Header.jsx
│   ├── Modal.jsx
│   ├── PilotCard.jsx
│   ├── ChampionshipCard.jsx
│   ├── RoundCard.jsx
│   ├── SharkTankCard.jsx
│   ├── ShareModal.jsx
│   ├── PermissionModal.jsx
│   ├── UI.jsx
│   └── index.js
├── pages/               # Páginas da aplicação
│   ├── LoginPage.jsx
│   ├── DashboardPage.jsx
│   ├── ChampionshipPage.jsx
│   ├── PermissionsPage.jsx
│   ├── HistoryPage.jsx
│   ├── ProtectedRoute.jsx
│   └── index.js
├── hooks/               # Custom hooks
│   ├── useAuth.js
│   ├── useChampionship.js
│   ├── useAsync.js
│   └── useForm.js
├── contexts/            # React Contexts
│   ├── AuthContext.jsx
│   └── ChampionshipContext.jsx
├── firebase/            # Configuração Firebase
│   └── config.js
├── services/            # Serviços de API/Database
│   ├── userService.js
│   └── championshipService.js
├── routes/              # Configuração de rotas
│   └── index.jsx
├── utils/               # Funções utilitárias
│   ├── rankingUtils.js
│   ├── shareUtils.js
│   ├── helpers.js
│   └── ui.js
├── styles/              # Estilos globais
│   └── globals.css
├── App.jsx              # Componente raiz
└── main.jsx             # Ponto de entrada
```

## 🎨 Padrões de Código

### Componentes Funcionais

```jsx
import React, { useState } from 'react'
import { motion } from 'framer-motion'

export function MeuComponente({ prop1, prop2 }) {
  const [estado, setEstado] = useState(null)

  const handleAlgo = () => {
    // Implementação
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="card p-4"
    >
      <h1>{prop1}</h1>
      <button onClick={handleAlgo}>{prop2}</button>
    </motion.div>
  )
}
```

### Hooks Customizados

```jsx
import { useCallback, useState } from 'react'

export function useMeuHook() {
  const [estado, setEstado] = useState(null)

  const funcao = useCallback(() => {
    // Implementação
  }, [])

  return { estado, funcao }
}
```

### Services

```javascript
import { collection, query, where, getDocs } from 'firebase/firestore'
import { db } from '../firebase/config'

export async function minhaFuncao(parametro) {
  try {
    const q = query(collection(db, 'colecao'), where('campo', '==', parametro))
    const snapshot = await getDocs(q)
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
  } catch (error) {
    console.error('Erro:', error)
    throw error
  }
}
```

## 🎯 Guia de Features

### Adicionando Nova Feature

1. Criar issue descrevendo a feature
2. Criar branch `feature/nome-da-feature`
3. Implementar componentes necessários
4. Implementar lógica (hooks, services)
5. Integrar com rotas se necessário
6. Testar em diferentes resoluções
7. Criar pull request

### Exemplo: Adicionar Nova Página

1. Criar `src/pages/NovaPagina.jsx`
2. Exportar em `src/pages/index.js`
3. Adicionar rota em `src/routes/index.jsx`
4. Importar e usar `ProtectedRoute` se necessário
5. Adicionar navegação na Header se necessário

## 🧪 Testando

### Testes Locais

```bash
# Build para testar
npm run build

# Preview do build
npm run preview
```

### Checklist de Teste

- [ ] Funciona em Mobile (< 640px)
- [ ] Funciona em Tablet (640px - 1024px)
- [ ] Funciona em Desktop (> 1024px)
- [ ] Carregamento de dados funciona
- [ ] Formulários funcionam
- [ ] Navegação funciona
- [ ] Logout funciona
- [ ] Nenhum erro no console

## 🔍 Debugging

### React DevTools

- Instale extensão React DevTools
- Inspecione componentes e props
- Verifique estado e contextos

### Console
- Verifique erros no console (F12)
- Use `console.log()` para debugging
- Remova logs antes de commit

### Firebase

- Verifique Firestore no console
- Verifique autenticação
- Verifique regras de segurança

## 📦 Build e Deploy

### Build Local

```bash
npm run build
```

### Deploy na Vercel

```bash
git push origin main
# Deploy automático via GitHub Actions
```

### Variáveis de Ambiente (Vercel)

1. Vá para Settings → Environment Variables
2. Adicione todas as variáveis do `.env`

## 🚨 Troubleshooting

### Erro: "Firebase is not initialized"
- Verifique credenciais em `.env`
- Reinicie servidor de desenvolvimento

### Erro: "Permission denied" no Firestore
- Verifique regras de segurança
- Verifique permissões de usuário

### Erro: Componente não renderiza
- Verifique imports
- Verifique props
- Verifique console para erros

### Erro: Vite não encontra módulo
- Execute `npm install`
- Verifique paths em `vite.config.js`
- Limpe node_modules e reinstale

## 📚 Recursos Úteis

- [React Docs](https://react.dev)
- [Firebase Docs](https://firebase.google.com/docs)
- [Vite Docs](https://vitejs.dev)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [Framer Motion Docs](https://www.framer.com/motion)

## 🤝 Pedir Ajuda

1. Verifique a documentação
2. Procure por issues similares
3. Abra uma issue descrevendo o problema
4. Inclua passos para reproduzir

---

Happy coding! 🚀
