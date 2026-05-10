'use client'

import { useState, useRef, useEffect } from 'react'
import { Bot, Send, Paperclip, Coffee } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ChatProductCard } from '@/components/chat-product-card'
import { cn } from '@/lib/utils'

interface Message {
  id: string
  role: 'ai' | 'user'
  text: string
  product?: {
    image: string
    title: string
    price: string
    roastLevel: string
    roastColor: string
  }
}

const initialMessages: Message[] = [
  {
    id: '1',
    role: 'ai',
    text: 'Halo! Saya Bang Kopi. Ada yang bisa saya bantu hari ini? Mau cari biji kopi untuk espresso atau seduh manual?',
  }
]

const quickSuggestions = [
  { label: '☕ Rekomendasi Robusta', value: 'Rekomendasikan biji kopi Robusta terbaik untuk espresso.' },
  { label: '🫖 Cara Seduh V60', value: 'Jelaskan cara seduh V60 yang benar untuk pemula.' },
  { label: '🌟 Biji Kopi Terlaris', value: 'Tampilkan biji kopi terlaris minggu ini.' },
]

export function AIBarista() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const chatEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  const sendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return
    
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: text.trim(),
    }
    
    const newMessages = [...messages, userMsg]
    setMessages(newMessages)
    setInput('')
    setIsLoading(true)

    try {
      const conversation = newMessages.map(m => ({
        role: m.role === 'ai' ? 'model' : 'user',
        text: m.text
      }))

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversation })
      })

      const data = await response.json()

      if (response.ok) {
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'ai',
          text: data.result.reply,
          product: data.result.productRecommendation || undefined
        }])
      } else {
        console.error('API Error:', data.error)
        setMessages(prev => [...prev, {
          id: Date.now().toString(),
          role: 'ai',
          text: 'Maaf, terjadi kesalahan saat menghubungi AI Barista.'
        }])
      }
    } catch (error) {
      console.error('Fetch error:', error)
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'ai',
        text: 'Maaf, gagal terhubung ke server.'
      }])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col rounded-2xl shadow-lg border border-border overflow-hidden bg-card h-[640px]">
      {/* Chat Header */}
      <div className="flex items-center gap-3 px-5 py-4 bg-primary text-primary-foreground shrink-0">
        <div className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
          <Bot className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <p className="font-bold text-sm">Bang Kopi</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" aria-hidden="true" />
            <span className="text-xs text-primary-foreground/80">Online</span>
          </div>
        </div>
        <Coffee className="w-5 h-5 text-primary-foreground/60" />
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-muted/30">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn('flex', msg.role === 'user' ? 'justify-end' : 'justify-start')}
          >
            <div className={cn('max-w-[85%]', msg.role === 'ai' && 'flex flex-col')}>
              {msg.role === 'ai' && (
                <div className="flex items-center gap-1.5 mb-1.5 ml-1">
                  <Bot className="w-3.5 h-3.5 text-muted-foreground" />
                  <span className="text-[11px] text-muted-foreground font-medium">Bang Kopi</span>
                </div>
              )}
              <div
                className={cn(
                  'px-4 py-3 rounded-2xl text-sm leading-relaxed',
                  msg.role === 'ai'
                    ? 'bg-card text-foreground shadow-sm border border-border rounded-tl-sm'
                    : 'bg-[var(--chat-bubble-user)] text-foreground shadow-sm rounded-tr-sm',
                )}
              >
                {msg.text}
              </div>
              {msg.product && (
                <ChatProductCard
                  image={msg.product.image}
                  title={msg.product.title}
                  price={msg.product.price}
                  roastLevel={msg.product.roastLevel}
                  roastColor={msg.product.roastColor}
                />
              )}
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="max-w-[85%] flex flex-col">
              <div className="flex items-center gap-1.5 mb-1.5 ml-1">
                <Bot className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-[11px] text-muted-foreground font-medium">Bang Kopi</span>
              </div>
              <div className="px-4 py-3 rounded-2xl text-sm leading-relaxed bg-card text-foreground shadow-sm border border-border rounded-tl-sm">
                <div className="flex gap-1 items-center h-5">
                  <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                  <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                  <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce"></span>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Suggestions */}
      <div className="px-4 py-2 border-t border-border bg-card shrink-0">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide" role="list" aria-label="Pertanyaan cepat">
          {quickSuggestions.map((s) => (
            <button
              key={s.label}
              role="listitem"
              onClick={() => sendMessage(s.value)}
              className="shrink-0 text-xs font-medium px-3 py-1.5 rounded-full border border-border bg-secondary text-foreground/80 hover:bg-accent hover:text-accent-foreground hover:border-accent transition-colors whitespace-nowrap"
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="px-4 py-3 border-t border-border bg-card shrink-0">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 text-muted-foreground hover:text-primary"
            aria-label="Upload gambar peralatan kopi"
          >
            <Paperclip className="w-4 h-4" />
          </Button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
            placeholder="Tanya seputar kopi atau alat seduh..."
            className="flex-1 text-sm bg-muted/50 border border-input rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-ring/50 placeholder:text-muted-foreground transition-all disabled:opacity-50"
            aria-label="Pesan ke Bang Kopi"
            disabled={isLoading}
          />
          <Button
            size="icon"
            className="shrink-0 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl w-10 h-10 disabled:opacity-50"
            onClick={() => sendMessage(input)}
            aria-label="Kirim pesan"
            disabled={isLoading}
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
