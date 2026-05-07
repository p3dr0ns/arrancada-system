import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '../hooks/useAuth'
import { useForm } from '../hooks/useForm'
import { Button, Input } from '../components/UI'
import { Mail, Lock, Loader } from 'lucide-react'
import toast from 'react-hot-toast'

export function LoginPage() {
  const navigate = useNavigate()
  const { loginWithEmail, loginWithGoogle, register, loading } = useAuth()
  const [isRegister, setIsRegister] = useState(false)

  const form = useForm(
    {
      email: '',
      password: '',
      displayName: '',
      confirmPassword: '',
    },
    async (values) => {
      try {
        if (isRegister) {
          if (values.password !== values.confirmPassword) {
            toast.error('As senhas não correspondem')
            return
          }
          await register(values.email, values.password, values.displayName)
          toast.success('Conta criada com sucesso!')
        } else {
          await loginWithEmail(values.email, values.password)
          toast.success('Login realizado!')
        }
        navigate('/dashboard')
      } catch (error) {
        toast.error(error.message)
      }
    }
  )

  const handleGoogleLogin = async () => {
    try {
      await loginWithGoogle()
      navigate('/dashboard')
      toast.success('Login com Google realizado!')
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-dark flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">Arrancada</h1>
          <p className="text-dark-400">Sistema de Gerenciamento de Campeonatos</p>
        </div>

        {/* Card */}
        <div className="card p-8 space-y-6">
          {/* Title */}
          <div>
            <h2 className="text-2xl font-bold mb-2">{isRegister ? 'Criar Conta' : 'Entrar'}</h2>
            <p className="text-dark-400 text-sm">
              {isRegister ? 'Preencha os dados para criar sua conta' : 'Entre com suas credenciais'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={form.handleSubmit} className="space-y-4">
            {isRegister && (
              <Input
                label="Nome"
                type="text"
                name="displayName"
                placeholder="Seu nome"
                value={form.values.displayName}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
              />
            )}

            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="seu@email.com"
              icon={Mail}
              value={form.values.email}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
            />

            <Input
              label="Senha"
              type="password"
              name="password"
              placeholder="••••••••"
              icon={Lock}
              value={form.values.password}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
            />

            {isRegister && (
              <Input
                label="Confirmar Senha"
                type="password"
                name="confirmPassword"
                placeholder="••••••••"
                icon={Lock}
                value={form.values.confirmPassword}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
              />
            )}

            <Button
              type="submit"
              isLoading={loading || form.isSubmitting}
              className="w-full"
            >
              {isRegister ? 'Criar Conta' : 'Entrar'}
            </Button>
          </form>

          {/* Google Login */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-dark-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-dark-800 text-dark-400">Ou continue com</span>
            </div>
          </div>

          <Button
            onClick={handleGoogleLogin}
            isLoading={loading}
            variant="secondary"
            className="w-full"
          >
            Google
          </Button>

          {/* Toggle Form */}
          <div className="text-center text-sm text-dark-400">
            {isRegister ? 'Já tem conta?' : 'Não tem conta?'}{' '}
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister)
                form.resetForm()
              }}
              className="text-primary-400 hover:text-primary-300 font-medium"
            >
              {isRegister ? 'Entrar' : 'Registrar'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
