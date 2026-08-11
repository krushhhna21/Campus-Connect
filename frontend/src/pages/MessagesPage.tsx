import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Search } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { useAuthStore } from '../store/authStore';
import { mockMessages, mockUsers } from '../lib/mockData';
import { clsx } from 'clsx';

export default function MessagesPage() {
  const { user } = useAuthStore();
  const [activeChat, setActiveChat] = useState(mockUsers.find(u => u.id !== user?.id && u.role !== user?.role));
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState(mockMessages);
  const bottomRef = useRef<HTMLDivElement>(null);

  const chatMessages = messages.filter(m =>
    (m.senderId === user?.id && m.receiverId === activeChat?.id) ||
    (m.senderId === activeChat?.id && m.receiverId === user?.id)
  );

  const contacts = mockUsers.filter(u => u.id !== user?.id);

  const sendMessage = () => {
    if (!input.trim() || !activeChat) return;
    const newMsg = {
      id: `m${Date.now()}`,
      senderId: user!.id,
      senderName: user!.name,
      receiverId: activeChat.id,
      content: input.trim(),
      timestamp: new Date().toISOString(),
      read: false,
    };
    setMessages(m => [...m, newMsg]);
    setInput('');
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages.length]);

  const roleColors: Record<string, string> = { student: '#00e5ff', faculty: '#7c3aed', admin: '#00ff88' };

  return (
    <AppLayout title="Messages" subtitle="Direct messaging and group chats">
      <div className="flex gap-4 h-[calc(100vh-160px)]">
        {/* Contact list */}
        <div className="w-72 flex-shrink-0 glass-card flex flex-col overflow-hidden p-0">
          <div className="p-4 border-b border-[rgba(255,255,255,0.05)]">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#4a6080]" />
              <input className="input-glass pl-8 py-2 text-sm" placeholder="Search contacts..." />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {contacts.map(c => {
              const lastMsg = messages.filter(m => m.senderId === c.id || m.receiverId === c.id).slice(-1)[0];
              const color = roleColors[c.role];
              return (
                <button key={c.id} onClick={() => setActiveChat(c)}
                  className={clsx('w-full flex items-center gap-3 px-4 py-3 hover:bg-[rgba(255,255,255,0.04)] transition-colors text-left border-b border-[rgba(255,255,255,0.03)]',
                    activeChat?.id === c.id && 'bg-[rgba(0,229,255,0.06)]')}>
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-[#0a0e17] flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${color}, #7c3aed)` }}>
                    {c.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white truncate">{c.name}</p>
                    <p className="text-[11px] text-[#4a6080] truncate">{lastMsg?.content ?? 'No messages'}</p>
                  </div>
                  <div className="text-[10px] text-[#263352] flex-shrink-0" style={{ color }}>
                    {c.role}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 glass-card flex flex-col p-0 overflow-hidden">
          {/* Header */}
          {activeChat && (
            <div className="flex items-center gap-3 px-5 py-4 border-b border-[rgba(255,255,255,0.05)]">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold text-[#0a0e17]"
                style={{ background: `linear-gradient(135deg, ${roleColors[activeChat.role]}, #7c3aed)` }}>
                {activeChat.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{activeChat.name}</p>
                <p className="text-[11px]" style={{ color: roleColors[activeChat.role] }}>{activeChat.role} · {activeChat.department}</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[#00ff88]" />
                <span className="text-[11px] text-[#00ff88]">Online</span>
              </div>
            </div>
          )}

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {chatMessages.length === 0 && (
              <div className="flex items-center justify-center h-full">
                <p className="text-[#263352] text-sm">No messages yet. Start the conversation!</p>
              </div>
            )}
            {chatMessages.map(m => {
              const isMe = m.senderId === user?.id;
              return (
                <motion.div key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                  className={clsx('flex', isMe ? 'justify-end' : 'justify-start')}>
                  <div className={isMe ? 'chat-bubble-out' : 'chat-bubble-in'}>
                    <p className="text-sm text-[#e2e8f0] leading-relaxed">{m.content}</p>
                    <p className="text-[10px] text-[#4a6080] mt-1 text-right">
                      {new Date(m.timestamp).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              );
            })}
            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-[rgba(255,255,255,0.05)]">
            <div className="flex gap-2">
              <input value={input} onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                className="input-glass flex-1 py-2.5 text-sm" placeholder="Type a message..." />
              <button onClick={sendMessage} disabled={!input.trim()} className="btn-primary px-4 py-2.5 text-sm">
                <Send size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
