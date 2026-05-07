import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Share2, Copy, MessageCircle, Mail } from 'lucide-react'
import { Modal } from './Modal'
import { Button } from './UI'
import { generateWhatsAppMessage, generateShareLink, copyToClipboard, formatPhoneNumber, generateWhatsAppLink } from '../utils/shareUtils'
import toast from 'react-hot-toast'

export function ShareModal({ isOpen, onClose, championship, pilots }) {
  const [copied, setCopied] = useState(false)
  const shareLink = generateShareLink(championship.id)
  const whatsappMessage = generateWhatsAppMessage(championship, pilots)

  const handleCopyLink = async () => {
    const success = await copyToClipboard(shareLink)
    if (success) {
      setCopied(true)
      toast.success('Link copiado!')
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleShareWhatsApp = () => {
    const message = `${championship.name}\n\n${whatsappMessage}`
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/?text=${encodedMessage}`
    window.open(whatsappUrl, '_blank')
  }

  const handleShareEmail = () => {
    const subject = `Convite: ${championship.name}`
    const body = `Você foi convidado para participar do campeonato "${championship.name}". Acesse este link para mais informações:\n\n${shareLink}`
    const mailtoUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    window.location.href = mailtoUrl
  }

  return (
    <Modal isOpen={isOpen} title="Compartilhar Campeonato" onClose={onClose}>
      <div className="space-y-4">
        {/* Link */}
        <div className="space-y-2">
          <label className="block text-sm font-medium">Link de Compartilhamento</label>
          <div className="flex gap-2">
            <input
              type="text"
              value={shareLink}
              readOnly
              className="input-field flex-1"
            />
            <button
              onClick={handleCopyLink}
              className="btn-primary p-3"
            >
              {copied ? '✓' : <Copy size={20} />}
            </button>
          </div>
        </div>

        {/* Share Options */}
        <div className="space-y-2">
          <p className="text-sm font-medium">Compartilhar em:</p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={handleShareWhatsApp}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <MessageCircle size={18} />
              <span>WhatsApp</span>
            </button>
            <button
              onClick={handleShareEmail}
              className="btn-secondary flex items-center justify-center gap-2"
            >
              <Mail size={18} />
              <span>Email</span>
            </button>
          </div>
        </div>

        {/* Close Button */}
        <Button onClick={onClose} variant="ghost" className="w-full">
          Fechar
        </Button>
      </div>
    </Modal>
  )
}
