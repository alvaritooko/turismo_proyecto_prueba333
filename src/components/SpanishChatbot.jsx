import { useState, useEffect } from 'react'
import { BsChatDots, BsX, BsRobot } from 'react-icons/bs'

function SpanishChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    // Cargar el script de Dialogflow
    const existingScript = document.querySelector('script[src*="dialogflow-console"]')
    if (!existingScript) {
      const script = document.createElement('script')
      script.src = 'https://www.gstatic.com/dialogflow-console/fast/messenger/bootstrap.js?v=1'
      script.async = true
      script.onload = () => {
        setIsLoaded(true)
        console.log('Dialogflow script loaded successfully')
      }
      document.head.appendChild(script)
    } else {
      setIsLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (isLoaded) {
      // Aplicar estilos personalizados para español
      const style = document.createElement('style')
      style.textContent = `
        df-messenger {
          --df-messenger-bot-message: #3b82f6;
          --df-messenger-button-titlebar-color: #1e40af;
          --df-messenger-chat-background-color: #f8fafc;
          --df-messenger-font-color: #1f2937;
          --df-messenger-send-icon: #3b82f6;
          --df-messenger-user-message: #10b981;
          --df-messenger-button-titlebar-font-color: #ffffff;
          --df-messenger-button-titlebar-background-color: #1e40af;
          --df-messenger-button-titlebar-border-radius: 12px 12px 0 0;
          --df-messenger-chat-border-radius: 12px;
          --df-messenger-chat-border: 1px solid #e5e7eb;
          --df-messenger-chat-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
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
          opacity: 1 !important;
          visibility: visible !important;
        }
        
        df-messenger df-messenger-chat {
          border-radius: 12px !important;
          overflow: hidden !important;
        }
        
        df-messenger df-messenger-chat df-messenger-messages {
          background-color: #f8fafc !important;
        }
        
        df-messenger df-messenger-chat df-messenger-input {
          background-color: #ffffff !important;
          border-top: 1px solid #e5e7eb !important;
        }
        
        df-messenger df-messenger-chat df-messenger-input input {
          color: #1f2937 !important;
          font-family: 'Inter', sans-serif !important;
          border: 1px solid #e5e7eb !important;
          border-radius: 20px !important;
          padding: 8px 16px !important;
        }
        
        df-messenger df-messenger-chat df-messenger-input button {
          background-color: #3b82f6 !important;
          color: #ffffff !important;
          border-radius: 50% !important;
          border: none !important;
          width: 40px !important;
          height: 40px !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          cursor: pointer !important;
        }
        
        df-messenger df-messenger-chat df-messenger-input button:hover {
          background-color: #2563eb !important;
        }
        
        df-messenger df-messenger-chat df-messenger-input button:disabled {
          background-color: #9ca3af !important;
          cursor: not-allowed !important;
        }
        
        df-messenger df-messenger-chat df-messenger-messages df-messenger-message {
          margin: 8px 0 !important;
        }
        
        df-messenger df-messenger-chat df-messenger-messages df-messenger-message df-messenger-message-bubble {
          border-radius: 12px !important;
          padding: 12px 16px !important;
          max-width: 80% !important;
        }
        
        df-messenger df-messenger-chat df-messenger-messages df-messenger-message[is="user"] df-messenger-message-bubble {
          background-color: #10b981 !important;
          color: #ffffff !important;
          margin-left: auto !important;
        }
        
        df-messenger df-messenger-chat df-messenger-messages df-messenger-message[is="bot"] df-messenger-message-bubble {
          background-color: #3b82f6 !important;
          color: #ffffff !important;
          margin-right: auto !important;
        }
      `
      document.head.appendChild(style)
    }
  }, [isLoaded, isOpen])

  return (
    <>
      {/* Botón flotante del chatbot */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`rounded-full p-4 shadow-lg transition-all duration-300 transform hover:scale-110 ${
            isOpen 
              ? 'bg-red-600 hover:bg-red-700 text-white' 
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
          title={isOpen ? "Cerrar chat" : "Chat con IA - Turismo Posadas"}
        >
          {isOpen ? (
            <BsX className="h-6 w-6" />
          ) : (
            <BsChatDots className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Elemento df-messenger con configuración en español */}
      <df-messenger
        intent="WELCOME"
        chat-title="TurismoPosadas"
        agent-id="ce5923ba-44c8-4056-827a-1ceecb6bcee6"
        language-code="es"
        locale="es-ES"
        expand="true"
        chat-icon="https://www.gstatic.com/images/branding/product/1x/dialogflow_32dp.png"
      ></df-messenger>

      {/* Indicador de carga */}
      {isOpen && !isLoaded && (
        <div className="fixed bottom-24 right-6 z-40 bg-white rounded-lg shadow-lg p-4 w-80">
          <div className="flex items-center space-x-3">
            <BsRobot className="h-6 w-6 text-blue-600 animate-pulse" />
            <div className="flex-1">
              <div className="text-sm font-medium text-gray-900">Cargando asistente virtual...</div>
              <div className="text-xs text-gray-500">Turismo Posadas IA</div>
            </div>
          </div>
        </div>
      )}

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

export default SpanishChatbot 