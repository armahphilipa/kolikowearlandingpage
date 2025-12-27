import React, { useState, useEffect, useRef } from 'react';
import { sendMessageStream } from '../services/geminiService';
import { ChatMessage } from '../types';

const SUGGESTIONS = [
  "Shop Shoes",
  "Track Order",
  "Repair Services",
  "Delivery Info"
];

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hi, I'm Koliko, your Koliko Wears assistant. How can I help today?",
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  // Listen for repair requests from RepairService component
  useEffect(() => {
    const handleRepairRequest = (e: Event) => {
      const customEvent = e as CustomEvent;
      const { name, service, imageName } = customEvent.detail;

      setIsOpen(true);
      
      // Simulate User Message
      const userMsg: ChatMessage = {
        id: Date.now().toString(),
        role: 'user',
        text: `I'd like to book a ${service} service. My name is ${name}. [Attached: ${imageName}]`,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, userMsg]);
      setIsTyping(true);

      // Simulate Bot Response after delay
      setTimeout(() => {
        const botMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: `Hello ${name}. I've received your request for ${service}. Based on the details provided, I'm analyzing the service requirements... The estimated turnaround time is typical for this service. Would you like me to proceed with generating a shipping label for you?`,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMsg]);
        setIsTyping(false);
      }, 2000);
    };

    window.addEventListener('koliko-repair-request', handleRepairRequest);
    return () => window.removeEventListener('koliko-repair-request', handleRepairRequest);
  }, []);

  const handleSend = async (text: string) => {
    if (!text.trim() || isTyping) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const stream = await sendMessageStream(text);
      
      const botMsgId = (Date.now() + 1).toString();
      let fullResponse = "";
      
      setMessages(prev => [...prev, {
        id: botMsgId,
        role: 'model',
        text: '',
        timestamp: new Date()
      }]);

      for await (const chunk of stream) {
        fullResponse += chunk;
        setMessages(prev => prev.map(msg => 
          msg.id === botMsgId ? { ...msg, text: fullResponse } : msg
        ));
      }
    } catch (error) {
      console.error("Chat error", error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: "I'm having a brief connection issue. Please try again or email support@kolikowear.com.",
        timestamp: new Date()
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend(input);
  };

  const simulateFileUpload = () => {
    // Simulate uploading a file by sending a system-like message
    handleSend("[User uploaded image: worn_shoe_photo.jpg]");
  };

  return (
    <>
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 ${isOpen ? 'bg-black dark:bg-gray-800 rotate-90' : 'bg-koliko-gold rotate-0'}`}
      >
        <i className={`fas ${isOpen ? 'fa-times text-white' : 'fa-comment-alt text-black'} text-xl`}></i>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-[90vw] md:w-[350px] h-[550px] bg-white dark:bg-[#1E1E1E] rounded-xl shadow-2xl z-50 flex flex-col overflow-hidden animate-slide-up border border-gray-200 dark:border-gray-800 font-sans">
          
          {/* Header */}
          <div className="bg-black dark:bg-[#121212] p-4 flex items-center justify-between shadow-md z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border-2 border-koliko-gold relative">
                 <img src="https://api.dicebear.com/7.x/bottts/svg?seed=Kola" alt="Kola" className="w-8 h-8 rounded-full" />
                 <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h3 className="text-white font-bold text-base tracking-wide">Koliko</h3>
                <p className="text-koliko-gold text-[10px] uppercase font-bold tracking-wider">
                  Koliko Assistant
                </p>
              </div>
            </div>
            <button onClick={() => setMessages([{id: 'welcome', role: 'model', text: "Hi, I'm Kola, your Koliko Wears assistant. How can I help today?", timestamp: new Date()}])} className="text-gray-500 hover:text-white transition-colors">
                <i className="fas fa-redo text-xs"></i>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-[#1A1A1A] space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-black dark:bg-koliko-gold text-white dark:text-black rounded-br-none' 
                    : 'bg-white dark:bg-[#2C2C2C] text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
                <span className="text-[10px] text-gray-400 mt-1 px-1">
                  {msg.timestamp.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                </span>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white dark:bg-[#2C2C2C] border border-gray-200 dark:border-gray-700 px-4 py-3 rounded-2xl rounded-bl-none shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                    <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions (only show if not typing and last message is from bot) */}
          {!isTyping && messages[messages.length - 1]?.role === 'model' && (
             <div className="px-4 py-2 bg-gray-50 dark:bg-[#1A1A1A] flex gap-2 overflow-x-auto scrollbar-hide">
                {SUGGESTIONS.map((suggestion) => (
                    <button 
                        key={suggestion}
                        onClick={() => handleSend(suggestion)}
                        className="flex-shrink-0 bg-white dark:bg-[#2C2C2C] border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 px-3 py-1.5 rounded-full text-xs font-medium hover:bg-koliko-gold hover:border-koliko-gold hover:text-black dark:hover:text-black transition-all shadow-sm whitespace-nowrap"
                    >
                        {suggestion}
                    </button>
                ))}
             </div>
          )}

          {/* Input */}
          <form onSubmit={handleFormSubmit} className="p-3 bg-white dark:bg-[#1E1E1E] border-t border-gray-200 dark:border-gray-800">
            <div className="flex items-center gap-2 bg-gray-100 dark:bg-[#2C2C2C] rounded-full px-2 py-1 border border-transparent focus-within:border-gray-300 dark:focus-within:border-gray-600 focus-within:bg-white dark:focus-within:bg-[#333333] transition-all">
              <button 
                type="button"
                onClick={simulateFileUpload}
                className="w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:text-black dark:hover:text-white transition-colors"
                title="Upload Image"
              >
                <i className="fas fa-paperclip text-sm"></i>
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-transparent text-gray-900 dark:text-white px-2 py-2 text-sm focus:outline-none placeholder-gray-500"
              />
              <button 
                type="submit" 
                disabled={!input.trim() || isTyping}
                className="w-8 h-8 rounded-full bg-koliko-gold flex items-center justify-center text-black disabled:opacity-50 disabled:cursor-not-allowed hover:bg-yellow-500 transition-colors shadow-sm"
              >
                <i className="fas fa-arrow-up text-xs"></i>
              </button>
            </div>
            <div className="text-center mt-2">
                 <p className="text-[10px] text-gray-400">Powered by Gemini AI</p>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatWidget;