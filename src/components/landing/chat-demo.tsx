import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChatInterface, type Message } from '../ui/chat-interface';

const SCRIPTED_MESSAGES: Message[] = [
    {
        id: '1',
        role: 'assistant',
        content: "¡Hola! 👋 ¿Cómo te sientes hoy? ¿Listo para practicar?",
        type: 'text',
        timestamp: new Date()
    },
    {
        id: '2',
        role: 'user',
        content: "Hola Sofia. Estoy bien, pero un poco *cansado*.",
        type: 'text',
        timestamp: new Date()
    },
    {
        id: '3',
        role: 'assistant',
        content: "Entiendo. ¿Por qué estás cansado? ¿Mucho trabajo en la oficina?",
        type: 'text',
        timestamp: new Date()
    },
    {
        id: '4',
        role: 'user',
        content: "Sí, demasiado trabajo hoy.",
        type: 'text',
        timestamp: new Date()
    },
    {
        id: '5',
        role: 'assistant',
        content: "¡Ánimo! Te mereces un descanso. Quizás esto te ayude: <br/><br/><span class='text-brand-purple font-bold'>☕ Coffee Culture</span> • <span class='text-brand-purple font-bold'>😴 Siesta Tips</span>",
        type: 'text',
        timestamp: new Date()
    },
    {
        id: '6',
        role: 'assistant',
        content: "Here is a virtual Cortado for you!",
        type: 'image',
        imageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop",
        timestamp: new Date()
    }
];

interface ChatDemoProps {
    onBack: () => void;
}

export function ChatDemo({ onBack }: ChatDemoProps) {
    const [visibleMessages, setVisibleMessages] = useState<Message[]>([]);
    const [isTyping, setIsTyping] = useState(false);
    const [step, setStep] = useState(0);

    // Sequence controller
    useEffect(() => {
        if (step >= SCRIPTED_MESSAGES.length) return;

        const currentMsg = SCRIPTED_MESSAGES[step];
        // Simulate typing delay based on message length, but faster for user messages
        const typingTime = currentMsg.role === 'assistant' ? 1500 : 800;

        // Start typing
        setIsTyping(true);

        const timer = setTimeout(() => {
            setIsTyping(false);
            setVisibleMessages(prev => [...prev, { ...currentMsg, timestamp: new Date() }]);

            // Wait a bit before starting next message
            const nextDelay = 1000;
            setTimeout(() => {
                setStep(prev => prev + 1);
            }, nextDelay);

        }, typingTime);

        return () => clearTimeout(timer);
    }, [step]);


    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
            <div className="w-full max-w-md h-[650px] relative">
                <ChatInterface
                    messages={visibleMessages}
                    isTyping={isTyping}
                />

                {/* Close/Back Button */}
                <button
                    onClick={onBack}
                    className="absolute -top-12 right-0 text-white/80 hover:text-white font-medium flex items-center gap-2 transition-colors"
                >
                    Close Demo <span className="text-xl">×</span>
                </button>
            </div>
        </motion.div>
    );
}
