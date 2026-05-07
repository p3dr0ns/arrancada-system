import React, { useState } from 'react'
import { Modal } from './Modal'
import { Button } from './UI'

export function PermissionModal({ isOpen, onClose, users, onUpdatePermission }) {
  return (
    <Modal isOpen={isOpen} title="Gerenciar Permissões" onClose={onClose}>
      <div className="space-y-4">
        {users && users.length > 0 ? (
          users.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-4 bg-dark-700 rounded-lg">
              <div>
                <p className="font-medium">{user.userName}</p>
                <p className="text-sm text-dark-400">{user.userEmail}</p>
              </div>
              <div className="flex gap-2">
                {['owner', 'editor', 'viewer'].map((role) => (
                  <button
                    key={role}
                    onClick={() => onUpdatePermission(user.id, role)}
                    className={`px-3 py-1 rounded-lg text-sm transition-colors ${
                      user.role === role
                        ? 'bg-primary-500 text-white'
                        : 'bg-dark-600 text-dark-300 hover:bg-dark-500'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-dark-400">Nenhum usuário com acesso</p>
        )}

        <Button onClick={onClose} variant="secondary" className="w-full">
          Fechar
        </Button>
      </div>
    </Modal>
  )
}
