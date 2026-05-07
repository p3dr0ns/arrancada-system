/**
 * Valida email
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Valida nome
 */
export function isValidName(name) {
  return name && name.trim().length >= 2 && name.trim().length <= 100
}

/**
 * Valida senha
 */
export function isValidPassword(password) {
  // Mínimo 6 caracteres
  return password && password.length >= 6
}

/**
 * Valida força da senha
 */
export function getPasswordStrength(password) {
  let strength = 0

  if (password.length >= 8) strength++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++
  if (/\d/.test(password)) strength++
  if (/[!@#$%^&*]/.test(password)) strength++

  return ['Fraca', 'Fraca', 'Média', 'Forte', 'Muito Forte'][strength]
}

/**
 * Trunca texto
 */
export function truncateText(text, maxLength = 50) {
  if (!text) return ''
  return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text
}

/**
 * Formata data
 */
export function formatDate(date) {
  if (!date) return ''

  const d = new Date(date)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()

  return `${day}/${month}/${year}`
}

/**
 * Formata data e hora
 */
export function formatDateTime(date) {
  if (!date) return ''

  const d = new Date(date)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  const hours = String(d.getHours()).padStart(2, '0')
  const minutes = String(d.getMinutes()).padStart(2, '0')

  return `${day}/${month}/${year} ${hours}:${minutes}`
}

/**
 * Formata tempo relativo
 */
export function formatTimeAgo(date) {
  if (!date) return ''

  const d = new Date(date)
  const now = new Date()
  const seconds = Math.floor((now - d) / 1000)

  if (seconds < 60) return 'agora'
  const minutes = Math.floor(seconds / 60)
  if (minutes < 60) return `há ${minutes}m`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `há ${hours}h`
  const days = Math.floor(hours / 24)
  if (days < 7) return `há ${days}d`
  const weeks = Math.floor(days / 7)
  if (weeks < 4) return `há ${weeks}w`

  return formatDate(d)
}

/**
 * Gera ID único
 */
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Classifica ranking por posição
 */
export function getRankingBadge(position) {
  if (position === 1) return '🥇'
  if (position === 2) return '🥈'
  if (position === 3) return '🥉'
  return `#${position}`
}

/**
 * Ordena array alfabeticamente
 */
export function sortAlphabetically(array, key) {
  return [...array].sort((a, b) => {
    const aValue = key ? a[key] : a
    const bValue = key ? b[key] : b
    return String(aValue).localeCompare(String(bValue))
  })
}

/**
 * Remove duplicatas de array
 */
export function removeDuplicates(array, key) {
  if (!key) return [...new Set(array)]
  const seen = new Set()
  return array.filter((item) => {
    const value = item[key]
    if (seen.has(value)) return false
    seen.add(value)
    return true
  })
}

/**
 * Agrupa array por propriedade
 */
export function groupBy(array, key) {
  return array.reduce((groups, item) => {
    const groupKey = item[key]
    if (!groups[groupKey]) {
      groups[groupKey] = []
    }
    groups[groupKey].push(item)
    return groups
  }, {})
}

/**
 * Pagina array
 */
export function paginate(array, page = 1, pageSize = 10) {
  const startIndex = (page - 1) * pageSize
  const endIndex = startIndex + pageSize
  return {
    data: array.slice(startIndex, endIndex),
    totalPages: Math.ceil(array.length / pageSize),
    currentPage: page,
    totalItems: array.length,
  }
}

/**
 * Busca em array
 */
export function searchArray(array, query, keys) {
  if (!query) return array

  const lowerQuery = query.toLowerCase()
  return array.filter((item) => {
    return keys.some((key) => {
      const value = item[key]
      return String(value).toLowerCase().includes(lowerQuery)
    })
  })
}
