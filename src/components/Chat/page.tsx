'use client';

import { useState, useRef, useEffect } from 'react';

import styles from './page.module.css';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatPanel() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);


    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!input.trim()) {
            return;
        }

        const userMessage: Message = { role: 'user', content: input };

        setMessages([...messages, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    messages: [...messages, userMessage],
                    conversationContext: 'investment_analysis'
                }),
            });

            if (!response.ok) {
                throw new Error('API request failed');
            }

            const data = await response.json();

            setMessages([...messages, userMessage, {
                role: 'assistant',
                content: data.resMessage || data.error || 'No response received.'
            }]);
        } catch {
            setMessages([...messages, userMessage, {
                role: 'assistant',
                content: 'Error: Could not get response. Please try again.'
            }]);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className={styles.container}>
            <h2>Do you have any questions?</h2>

            <div className={styles.messagesContainer}>
                {messages.length === 0 && (
                    <div className={styles.emptyState}>
                        Here you can ask deeper questions about investments, markets, or strategies...
                    </div>
                )}

                {messages.map((msg, idx) => (
                    <div
                        key={idx}
                        className={`${styles.message} ${styles[msg.role]}`}
                    >
                        <div className={styles.messageContent}>{msg.content}</div>
                    </div>
                ))}

                {isLoading && (
                    <div className={`${styles.message} ${styles.assistant}`}>
                        <div className={styles.messageContent}>Thinking...</div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSubmit} className={styles.inputForm}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Let's chat..."
                    className={styles.input}
                    disabled={isLoading}
                />
                <button
                    type="submit"
                    disabled={isLoading || !input.trim()}
                    className={styles.sendButton}
                >
                    Send
                </button>
            </form>
        </div>
    )
}