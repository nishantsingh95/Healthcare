import { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';

export const AIChatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, sender: 'bot', text: "Hi, I'm Eva, your health support assistant. How can I help you today? (e.g., 'I have a fever', 'Join as volunteer')" }
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!inputText.trim()) return;

        const userMsg = { id: Date.now(), sender: 'user', text: inputText };
        setMessages(prev => [...prev, userMsg]);
        setInputText('');
        setIsTyping(true);

        // Mock AI Logic
        setTimeout(() => {
            let botResponse = "I'm not sure I understand. Could you please clarify?";
            const lowerInput = userMsg.text.toLowerCase();

            if (lowerInput.includes('fever') || lowerInput.includes('headache') || lowerInput.includes('pain')) {
                botResponse = "I understand you're feeling unwell. Since I am an AI, I cannot provide medical advice. However, based on your symptoms, I recommend visiting a general practitioner. Would you like our volunteer team to contact you?";
            } else if (lowerInput.includes('emergency') || lowerInput.includes('blood') || lowerInput.includes('chest')) {
                botResponse = "⚠️ This sounds like a medical emergency. Please call local emergency services immediately (911/112). Do not wait for a response here.";
            } else if (lowerInput.includes('volunteer') || lowerInput.includes('join')) {
                botResponse = "That's great! You can sign up using the form on this page. Scroll down to the 'Join Our Mission' section.";
            } else if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
                botResponse = "Hello there! How can I assist you today?";
            }

            setMessages(prev => [...prev, { id: Date.now() + 1, sender: 'bot', text: botResponse }]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <>
            {/* Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    position: 'fixed',
                    bottom: '2rem',
                    right: '2rem',
                    width: '60px',
                    height: '60px',
                    borderRadius: '50%',
                    background: 'var(--primary)',
                    color: 'white',
                    boxShadow: 'var(--shadow-lg)',
                    zIndex: 999,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'transform 0.2s'
                }}
                className="chat-toggle"
            >
                {isOpen ? <X /> : <MessageSquare />}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div style={{
                    position: 'fixed',
                    bottom: '7rem',
                    right: '2rem',
                    width: '350px',
                    maxWidth: 'calc(100vw - 4rem)',
                    height: '500px',
                    background: 'white',
                    borderRadius: 'var(--radius-lg)',
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
                    zIndex: 999,
                    display: 'flex',
                    flexDirection: 'column',
                    border: '1px solid #E2E8F0',
                    overflow: 'hidden'
                }}>
                    {/* Header */}
                    <div style={{ padding: '1rem', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div style={{ width: '32px', height: '32px', background: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Bot color="var(--primary)" size={20} />
                        </div>
                        <div>
                            <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Eva <span style={{ fontSize: '0.75rem', opacity: 0.8, fontWeight: 400 }}>| Medical Assistant</span></h3>
                        </div>
                    </div>

                    {/* Messages */}
                    <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', background: '#F8FAFC', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {messages.map(msg => (
                            <div
                                key={msg.id}
                                style={{
                                    alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                                    maxWidth: '80%',
                                    padding: '0.75rem 1rem',
                                    borderRadius: '1rem',
                                    background: msg.sender === 'user' ? 'var(--primary)' : 'white',
                                    color: msg.sender === 'user' ? 'white' : 'var(--text-main)',
                                    boxShadow: msg.sender === 'bot' ? 'var(--shadow-sm)' : 'none',
                                    borderBottomRightRadius: msg.sender === 'user' ? '0' : '1rem',
                                    borderTopLeftRadius: msg.sender === 'bot' ? '0' : '1rem'
                                }}
                            >
                                {msg.text}
                            </div>
                        ))}
                        {isTyping && (
                            <div style={{ alignSelf: 'flex-start', background: 'white', padding: '0.5rem 1rem', borderRadius: '1rem', borderTopLeftRadius: 0, boxShadow: 'var(--shadow-sm)', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                                Eva is typing...
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} style={{ padding: '1rem', background: 'white', borderTop: '1px solid #E2E8F0', display: 'flex', gap: '0.5rem' }}>
                        <input
                            type="text"
                            placeholder="Type a message..."
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            style={{ border: 'none', background: '#F1F5F9', borderRadius: '2rem', padding: '0.75rem 1.25rem' }}
                        />
                        <button type="submit" style={{ width: '48px', height: '48px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <Send size={20} />
                        </button>
                    </form>
                </div>
            )}
        </>
    );
};
