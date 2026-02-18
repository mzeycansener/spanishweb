import { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Image as ImageIcon, Mic } from 'lucide-react';
import { cn } from '../../lib/utils';

export interface Message {
    id: string;
    role: 'user' | 'assistant';
    content: string;
    type: 'text' | 'image';
    imageUrl?: string;
    timestamp: Date;
}

interface ChatInterfaceProps {
    messages: Message[];
    isTyping: boolean;
    onSendMessage?: (message: string) => void; // Optional for demo
    userAvatar?: string;
    assistantAvatar?: string;
}

export function ChatInterface({
    messages,
    isTyping,
    userAvatar = "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=200&auto=format&fit=crop",
    assistantAvatar = "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop"
}: ChatInterfaceProps) {
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    return (
        <div className="flex flex-col h-full bg-[#FAF9F6] rounded-3xl overflow-hidden shadow-2xl border border-gray-200/50">
            {/* Header */}
            <div className="bg-white/80 backdrop-blur-md p-4 border-b border-gray-100 flex items-center gap-3 sticky top-0 z-10">
                <div className="relative">
                    <img
                        src={assistantAvatar}
                        alt="Sofia"
                        className="w-10 h-10 rounded-full object-cover border-2 border-brand-purple"
                    />
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></span>
                </div>
                <div>
                    <h3 className="font-bold text-gray-800">Sofia</h3>
                    <p className="text-xs text-brand-purple font-medium">AI Tutor • Online</p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
                <AnimatePresence initial={false}>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 20, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.3 }}
                            className={cn(
                                "flex items-end gap-3",
                                msg.role === 'user' ? "flex-row-reverse" : "flex-row"
                            )}
                        >
                            {/* Avatar */}
                            <img
                                src={msg.role === 'user' ? userAvatar : assistantAvatar}
                                alt={msg.role}
                                className="w-8 h-8 rounded-full object-cover shrink-0 mb-1 shadow-sm"
                            />

                            {/* Bubble */}
                            <div className={cn(
                                "max-w-[80%] p-4 rounded-2xl shadow-sm text-sm md:text-base leading-relaxed relative group",
                                msg.role === 'user'
                                    ? "bg-gradient-to-br from-orange-400 to-amber-500 text-white rounded-br-none"
                                    : "bg-white border border-gray-100 text-gray-700 rounded-bl-none"
                            )}>
                                {msg.type === 'image' && msg.imageUrl ? (
                                    <div className="mb-2 rounded-xl overflow-hidden">
                                        <img src={msg.imageUrl} alt="Calculated Attachment" className="w-full h-auto" />
                                    </div>
                                ) : null}

                                <p dangerouslySetInnerHTML={{ __html: msg.content }} />

                                <span className={cn(
                                    "text-[10px] absolute -bottom-5 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap",
                                    msg.role === 'user' ? "right-0 text-gray-400" : "left-0 text-gray-400"
                                )}>
                                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Typing Indicator */}
                {isTyping && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex items-center gap-3"
                    >
                        <img
                            src={assistantAvatar}
                            alt="Sofia"
                            className="w-8 h-8 rounded-full object-cover shrink-0 mb-1"
                        />
                        <div className="bg-white border border-gray-100 p-3 rounded-2xl rounded-bl-none shadow-sm flex gap-1">
                            <motion.span
                                animate={{ y: [0, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 0.6, delay: 0 }}
                                className="w-2 h-2 bg-brand-purple/40 rounded-full"
                            />
                            <motion.span
                                animate={{ y: [0, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }}
                                className="w-2 h-2 bg-brand-purple/40 rounded-full"
                            />
                            <motion.span
                                animate={{ y: [0, -5, 0] }}
                                transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }}
                                className="w-2 h-2 bg-brand-purple/40 rounded-full"
                            />
                        </div>
                    </motion.div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {/* Input Area (Visual Only for Demo) */}
            <div className="p-4 bg-white border-t border-gray-100">
                <div className="flex items-center gap-2 bg-gray-50 rounded-full px-4 py-2 border border-gray-200/50 focus-within:border-brand-purple/50 focus-within:ring-2 focus-within:ring-brand-purple/10 transition-all">
                    <button className="text-gray-400 hover:text-brand-purple transition-colors">
                        <ImageIcon className="w-5 h-5" />
                    </button>
                    <input
                        type="text"
                        placeholder="Type a message..."
                        className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder:text-gray-400"
                        disabled
                    />
                    <button className="text-gray-400 hover:text-brand-purple transition-colors">
                        <Mic className="w-5 h-5" />
                    </button>
                    <button className="bg-brand-purple/10 p-2 rounded-full text-brand-purple hover:bg-brand-purple hover:text-white transition-all ml-1">
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
