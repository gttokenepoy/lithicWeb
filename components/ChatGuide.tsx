import React, { useState, useRef, useEffect, useCallback } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { geminiService } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatGuide: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: '0', role: 'model', text: "Greetings, traveler. I am Lithos, a personally trained AI forged from our curated Stone Age sources. Ask me about stone tools, the great beasts, or how our ancestors survived the cold." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const previousMessageCount = useRef(messages.length);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToBottom = useCallback((immediate = false) => {
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    const performScroll = () => {
      if (messagesEndRef.current) {
        messagesEndRef.current.scrollIntoView({
          behavior: immediate ? 'auto' : 'smooth',
          block: 'end'
        });
      }
    };

    if (immediate) {
      performScroll();
    } else {
      scrollTimeoutRef.current = setTimeout(performScroll, 100);
    }
  }, []);

  useEffect(() => {
    // Only scroll when new messages are added, not on initial mount
    if (messages.length > previousMessageCount.current) {
      scrollToBottom();
    }
    previousMessageCount.current = messages.length;
  }, [messages, scrollToBottom]);

  useEffect(() => {
    // Cleanup timeout on unmount
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputValue
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    const modelMsgId = (Date.now() + 1).toString();
    const modelMsgPlaceholder: ChatMessage = {
      id: modelMsgId,
      role: 'model',
      text: '',
      isTyping: true
    };

    setMessages(prev => [...prev, modelMsgPlaceholder]);

    try {
      const stream = await geminiService.sendMessageStream(userMsg.text);
      let fullText = '';

      for await (const chunk of stream) {
        fullText += chunk;
        setMessages(prev => prev.map(msg =>
          msg.id === modelMsgId
            ? { ...msg, text: fullText, isTyping: false }
            : msg
        ));
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => prev.map(msg =>
        msg.id === modelMsgId
          ? { ...msg, text: "The spirits are silent. I cannot answer right now. Please try again later.", isTyping: false }
          : msg
      ));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="min-h-screen pt-24 pb-16 bg-stone-900 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Animated Pattern Background - Diagonal Parallax Scroll */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle, #d97706 1px, transparent 1px)`,
            backgroundSize: '30px 30px',
            animation: 'patternMove 20s linear infinite'
          }}
        />
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle, #f59e0b 2px, transparent 2px)`,
            backgroundSize: '50px 50px',
            animation: 'patternMoveReverse 30s linear infinite'
          }}
        />
      </div>

      <div className="w-full max-w-5xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-block p-4 rounded-full bg-stone-800 border border-amber-900/50 mb-4 shadow-lg">
            <svg className="w-10 h-10 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-stone-100 font-display">Ask the Guardian</h2>
          <p className="text-stone-400 mt-2">Lithos uses ancient wisdom (an AI) to answer your questions.</p>
        </div>

        <div className="bg-stone-950 rounded-2xl border border-stone-800 overflow-hidden shadow-2xl flex flex-col h-[600px] w-full relative">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-stone-900/50 to-stone-950 pointer-events-none"></div>

          {/* Chat History */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 scroll-smooth">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                {msg.role === 'model' && (
                  <div className="w-8 h-8 rounded-full bg-stone-800 border border-amber-700/50 flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <span className="text-amber-600 font-bold text-xs">AI</span>
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-6 py-4 shadow-md ${msg.role === 'user'
                    ? 'bg-amber-700 text-stone-100 rounded-br-none'
                    : 'bg-stone-800 text-stone-200 rounded-bl-none border border-stone-700'
                    }`}
                >
                  <div className="prose prose-invert prose-sm max-w-none leading-relaxed">
                    <ReactMarkdown
                      remarkPlugins={[remarkGfm]}
                      components={{
                        p: ({children}) => <p className="mb-2 last:mb-0">{children}</p>,
                        strong: ({children}) => <strong className="font-bold text-amber-400">{children}</strong>,
                        em: ({children}) => <em className="italic text-stone-300">{children}</em>,
                        ul: ({children}) => <ul className="list-disc ml-4 mb-2">{children}</ul>,
                        ol: ({children}) => <ol className="list-decimal ml-4 mb-2">{children}</ol>,
                        li: ({children}) => <li className="mb-1">{children}</li>,
                        a: ({href, children}) => (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-amber-400 hover:text-amber-300 underline decoration-amber-400/50 hover:decoration-amber-300 underline-offset-2 transition-colors font-medium"
                          >
                            {children}
                          </a>
                        ),
                      }}
                    >
                      {msg.text}
                    </ReactMarkdown>
                  </div>
                  {msg.isTyping && (
                    <span className="flex space-x-1 mt-2 h-4 items-center">
                      <span className="w-1.5 h-1.5 bg-stone-500 rounded-full animate-bounce"></span>
                      <span className="w-1.5 h-1.5 bg-stone-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                      <span className="w-1.5 h-1.5 bg-stone-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                    </span>
                  )}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-stone-900 border-t border-stone-800 relative z-10">
            <form onSubmit={handleSubmit} className="flex space-x-4">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask Lithos anything..."
                className="flex-1 bg-stone-800 text-stone-100 placeholder-stone-500 border border-stone-700 rounded-xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 transition-all shadow-inner"
                disabled={isLoading}
              />
              <button
                type="submit"
                disabled={isLoading || !inputValue.trim()}
                className="bg-amber-600 hover:bg-amber-500 disabled:bg-stone-800 disabled:text-stone-600 text-stone-900 font-bold rounded-xl px-6 py-3 transition-all flex items-center justify-center shadow-lg hover:shadow-amber-900/20 hover:-translate-y-0.5"
              >
                <svg className="w-6 h-6 rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChatGuide;