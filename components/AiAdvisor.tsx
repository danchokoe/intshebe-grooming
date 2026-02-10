import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, Image as ImageIcon, Camera } from 'lucide-react';
import { getGroomingAdvice, analyzeBeardImage } from '../services/geminiService';
import { Message } from '../types';

const AiAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Greetings. I'm the Intshebe Grooming Advisor. Upload a photo of your beard for personalized advice, or ask me any grooming questions!" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = async () => {
    if ((!input.trim() && !selectedImage) || isLoading) return;

    // If there's an image, analyze it
    if (selectedImage) {
      const userMsg: Message = { 
        role: 'user', 
        text: input.trim() || "Please analyze my beard",
        image: selectedImage 
      };
      setMessages(prev => [...prev, userMsg]);
      setInput('');
      setIsLoading(true);

      try {
        const responseText = await analyzeBeardImage(selectedImage);
        setMessages(prev => [...prev, { role: 'model', text: responseText }]);
      } catch (error) {
        setMessages(prev => [...prev, { role: 'model', text: "My apologies, I'm having trouble analyzing the image." }]);
      } finally {
        setIsLoading(false);
        setSelectedImage(null);
      }
    } else {
      // Regular text query
      const userMsg: Message = { role: 'user', text: input };
      setMessages(prev => [...prev, userMsg]);
      setInput('');
      setIsLoading(true);

      try {
        const responseText = await getGroomingAdvice(input);
        setMessages(prev => [...prev, { role: 'model', text: responseText }]);
      } catch (error) {
        setMessages(prev => [...prev, { role: 'model', text: "My apologies, I seem to be having connection issues." }]);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const removeImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-gold-500 text-black px-4 py-3 rounded-full shadow-lg hover:bg-gold-400 transition-all transform hover:scale-105 ${isOpen ? 'hidden' : 'flex'}`}
      >
        <Sparkles className="h-5 w-5" />
        <span className="font-bold uppercase tracking-wider text-sm">Beard Advisor</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-full max-w-sm bg-dark-800 border border-gold-500/30 rounded-lg shadow-2xl flex flex-col overflow-hidden animate-slideUp" style={{ height: '600px' }}>
          {/* Header */}
          <div className="bg-gold-500 px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-black" />
              <h3 className="font-bold text-black uppercase tracking-wider text-sm">Intshebe AI</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-black hover:bg-black/10 rounded-full p-1">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-dark-900/50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div 
                  className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-white/10 text-white rounded-br-none' 
                      : 'bg-gold-500/10 border border-gold-500/20 text-gray-200 rounded-bl-none'
                  }`}
                >
                  {msg.image && (
                    <img 
                      src={msg.image} 
                      alt="Uploaded beard" 
                      className="rounded-lg mb-2 max-w-full h-auto"
                    />
                  )}
                  <div className="whitespace-pre-wrap">{msg.text}</div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                 <div className="bg-gold-500/10 border border-gold-500/20 text-gray-200 rounded-lg rounded-bl-none px-4 py-3 text-sm">
                    <span className="animate-pulse">Analyzing...</span>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Image Preview */}
          {selectedImage && (
            <div className="px-4 py-2 bg-dark-800 border-t border-white/10">
              <div className="relative inline-block">
                <img 
                  src={selectedImage} 
                  alt="Selected" 
                  className="h-20 w-20 object-cover rounded-lg"
                />
                <button
                  onClick={removeImage}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 bg-dark-800 border-t border-white/10">
            <div className="flex gap-2">
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                onChange={handleImageSelect}
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-dark-900 border border-white/20 text-gold-500 p-2 rounded-md hover:bg-dark-700 transition-colors"
                title="Upload beard photo"
              >
                <Camera className="h-5 w-5" />
              </button>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder={selectedImage ? "Add a message (optional)" : "Ask about beard care..."}
                className="flex-1 bg-dark-900 border border-white/20 rounded-md px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 transition-colors"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || (!input.trim() && !selectedImage)}
                className="bg-gold-500 text-black p-2 rounded-md hover:bg-gold-400 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AiAdvisor;