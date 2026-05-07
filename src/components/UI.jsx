import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export function Loading({ size = 'md', text }) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className={`${sizeClasses[size]} border-3 border-dark-700 border-t-primary-500 rounded-full animate-spin`} />
      {text && <p className="text-dark-400 text-sm">{text}</p>}
    </div>
  )
}

export function EmptyState({ icon: Icon, title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      {Icon && <Icon size={64} className="text-dark-600 mb-4" />}
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-dark-400 text-center mb-6">{message}</p>
      {action}
    </div>
  )
}

export function LoadingSkeleton({ count = 3, variant = 'card' }) {
  return (
    <div className={variant === 'card' ? 'grid grid-cols-1 gap-4' : 'space-y-4'}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="skeleton h-24 rounded-lg" />
      ))}
    </div>
  )
}

export function Toast({ message, type = 'info', icon }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, x: 20 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={{ opacity: 0, y: 20, x: 20 }}
      className={`flex items-center gap-3 px-4 py-3 rounded-lg ${
        type === 'success'
          ? 'bg-green-900 bg-opacity-50 text-green-300 border border-green-700'
          : type === 'error'
            ? 'bg-red-900 bg-opacity-50 text-red-300 border border-red-700'
            : 'bg-primary-900 bg-opacity-50 text-primary-300 border border-primary-700'
      }`}
    >
      {icon && icon}
      <span>{message}</span>
    </motion.div>
  )
}

export function Tabs({ tabs, activeTab, onChange }) {
  return (
    <div className="flex gap-2 border-b border-dark-700 overflow-x-auto scrollbar-hide">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={`px-4 py-3 border-b-2 transition-colors whitespace-nowrap ${
            activeTab === tab.id
              ? 'border-primary-500 text-primary-300'
              : 'border-transparent text-dark-400 hover:text-dark-200'
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}

export function Badge({ children, variant = 'primary' }) {
  const variants = {
    primary: 'badge-primary',
    accent: 'badge-accent',
    success: 'badge-success',
    danger: 'badge-danger',
  }

  return <span className={`badge ${variants[variant]}`}>{children}</span>
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled = false,
  className = '',
  ...props
}) {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    danger: 'btn-danger',
    ghost: 'btn-ghost',
  }

  const sizes = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  }

  return (
    <button
      disabled={disabled || isLoading}
      className={`${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
          Carregando...
        </div>
      ) : (
        children
      )}
    </button>
  )
}

export function Input({ label, error, ...props }) {
  return (
    <div className="space-y-2">
      {label && <label className="block text-sm font-medium">{label}</label>}
      <input className={`input-field ${error ? 'border-red-500' : ''}`} {...props} />
      {error && <p className="text-red-400 text-sm">{error}</p>}
    </div>
  )
}

export function Textarea({ label, error, ...props }) {
  return (
    <div className="space-y-2">
      {label && <label className="block text-sm font-medium">{label}</label>}
      <textarea className={`input-field resize-none ${error ? 'border-red-500' : ''}`} {...props} />
      {error && <p className="text-red-400 text-sm">{error}</p>}
    </div>
  )
}
