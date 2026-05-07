import React from 'react'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from './contexts/AuthContext'
import { ChampionshipProvider } from './contexts/ChampionshipContext'
import { AppRoutes } from './routes'
import './styles/globals.css'

function App() {
  return (
    <AuthProvider>
      <ChampionshipProvider>
        <AppRoutes />
        <Toaster
          position="top-right"
          reverseOrder={false}
          gutter={8}
          toastOptions={{
            duration: 4000,
            style: {
              background: '#1f2937',
              color: '#fff',
              borderRadius: '8px',
              border: '1px solid #374151',
            },
          }}
        />
      </ChampionshipProvider>
    </AuthProvider>
  )
}

export default App
