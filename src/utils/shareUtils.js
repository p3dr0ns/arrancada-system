/**
 * Gera mensagem para compartilhamento no WhatsApp
 */
export function generateWhatsAppMessage(championship, pilots) {
  let message = `🏁 *${championship.name}*\n\n`

  message += `📋 *Ranking Atual*\n`
  pilots.slice(0, 5).forEach((pilot, index) => {
    message += `${index + 1}. ${pilot.name} - ${pilot.points}pts (${pilot.wins}V)\n`
  })

  message += `\n🔥 *Próximas Rodadas*\n`
  message += `Total de rodadas: 5\n`

  message += `\n🥇 *Mais Informações*\n`
  message += `Acesse o aplicativo para mais detalhes!`

  return message
}

/**
 * Gera link para compartilhamento
 */
export function generateShareLink(championshipId, baseUrl = window.location.origin) {
  return `${baseUrl}/championship/${championshipId}/public`
}

/**
 * Codifica dados para URL
 */
export function encodeShareData(data) {
  return btoa(JSON.stringify(data))
}

/**
 * Decodifica dados da URL
 */
export function decodeShareData(encoded) {
  try {
    return JSON.parse(atob(encoded))
  } catch (error) {
    console.error('Error decoding share data:', error)
    return null
  }
}

/**
 * Gera URL para compartilhamento por email
 */
export function generateEmailShareLink(championship, recipientEmail) {
  const subject = `Convite para ${championship.name}`
  const body = `Você foi convidado para participar do campeonato "${championship.name}". Clique aqui para aceitar o convite e começar a competir!`
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Copia texto para clipboard
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (error) {
    console.error('Error copying to clipboard:', error)
    return false
  }
}

/**
 * Gera URL para WhatsApp
 */
export function generateWhatsAppLink(phoneNumber, message) {
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`
}

/**
 * Formata número de telefone
 */
export function formatPhoneNumber(phone) {
  // Remove tudo que não é número
  const cleaned = phone.replace(/\D/g, '')

  // Se for número brasileiro
  if (cleaned.length === 11) {
    return `55${cleaned}`
  }

  return cleaned
}
