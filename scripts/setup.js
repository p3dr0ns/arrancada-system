#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

const envExamplePath = path.join(__dirname, '..', '.env.example')
const envPath = path.join(__dirname, '..', '.env')

// Se .env não existir, copiar de .env.example
if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath)
    console.log('✅ Arquivo .env criado. Preencha com suas credenciais do Firebase.')
  } else {
    console.warn('⚠️ .env.example não encontrado')
  }
}
