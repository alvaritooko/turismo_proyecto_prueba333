import { useState, useEffect } from 'react'
import { BsChatDots, BsX } from 'react-icons/bs'

function SimpleChatbot() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    // Agregar estilos personalizados para el chatbot
    const style = document.createElement('style')
    style.textContent = `
      df-messenger {
        --df-messenger-bot-message: #3b82f6;
        --df-messenger-button-titlebar-color: #1e40af;
        --df-messenger-chat-background-color: #f8fafc;
        --df-messenger-font-color: #1f2937;
        --df-messenger-send-icon: #3b82f6;
        --df-messenger-user-message: #10b981;
        position: fixed !important;
        bottom: 80px !important;
        right: 20px !important;
        z-index: 1000 !important;
        width: 350px !important;
        height: 500px !important;
        border-radius: 12px !important;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3) !important;
        overflow: hidden !important;
        display: ${isOpen ? 'block' : 'none'} !important;
      }
    `
    document.head.appendChild(style)

    return () => {
      const existingStyle = document.querySelector('style[data-chatbot-style]')
      if (existingStyle) {
        existingStyle.remove()
      }
    }
  }, [isOpen])

  return (
    <>
      {/* Botón flotante del chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen ? (
          <button
            onClick={() => setIsOpen(true)}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 transform hover:scale-110"
            title="Chat con IA - Turismo Posadas"
          >
            <BsChatDots className="h-6 w-6" />
          </button>
        ) : (
          <button
            onClick={() => setIsOpen(false)}
            className="bg-red-600 hover:bg-red-700 text-white rounded-full p-4 shadow-lg transition-all duration-300 transform hover:scale-110"
            title="Cerrar chat"
          >
            <BsX className="h-6 w-6" />
          </button>
        )}
      </div>

      {/* Elemento df-messenger */}
      <df-messenger
        intent="WELCOME"
        chat-title="TurismoPosadas"
        agent-id="ce5923ba-44c8-4056-827a-1ceecb6bcee6"
        language-code="es"
      ></df-messenger>

      {/* Overlay para cerrar el chat al hacer clic fuera */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

export default SimpleChatbot 