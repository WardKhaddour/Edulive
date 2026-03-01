import { ID } from '@/common/types/id.type'
import React, { useState } from 'react'
import { Avatar } from '../Avatar/Avatar'

interface Message {
  from: {
    email: string
    avatar: string[]
    id: ID
    socketId: string
  }
  message: string
  timestamp: Date
}

interface FloatingChatProps {
  messages?: Message[]
  onSend: (message: string) => void
}

export const Chat: React.FC<FloatingChatProps> = ({
  messages = [],
  onSend,
}) => {
  const [isOpen, setIsOpen] = useState(false)
  const [newMessage, setNewMessage] = useState('')

  const handleSend = () => {
    if (newMessage.trim()) {
      onSend(newMessage)
      setNewMessage('')
    }
  }
  console.log(messages)

  return (
    <div className='fixed bottom-20 right-5 z-50'>
      {isOpen && (
        <div className='flex max-h-96 w-80 flex-col rounded-lg border border-primary bg-white p-4 shadow-lg'>
          <div className='mb-4 flex items-center justify-between'>
            <h2 className='text-lg font-semibold'>Chat</h2>
            <button
              onClick={() => setIsOpen(false)}
              className='text-gray-500 hover:text-gray-700'
            >
              &times;
            </button>
          </div>

          <div className='flex-1'>
            {messages.map(msg => (
              <div
                key={msg.timestamp.toString()}
                className='mb-3 flex items-start'
              >
                <Avatar
                  size='small'
                  src={msg.from.avatar?.[0]}
                  className='mr-3 h-8 w-8 rounded-full'
                />
                <div>
                  <p className='text-sm font-semibold'>{msg.from.email}</p>
                  <p className='text-sm text-gray-700'>{msg.message}</p>
                </div>
              </div>
            ))}
          </div>

          <div className='mt-4'>
            <input
              type='text'
              value={newMessage}
              onChange={e => setNewMessage(e.target.value)}
              className='w-full rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
              placeholder='Type your message...'
            />
            <button
              onClick={handleSend}
              className='mt-2 w-full rounded-md bg-blue-500 p-2 text-white hover:bg-blue-600 focus:outline-none'
            >
              Send
            </button>
          </div>
        </div>
      )}

      <button
        onClick={() => setIsOpen(!isOpen)}
        className='fixed bottom-5 right-5 rounded-full bg-blue-500 p-4 text-white shadow-lg hover:bg-blue-600 focus:outline-none'
      >
        {isOpen ? 'Close' : 'Chat'}
      </button>
    </div>
  )
}
