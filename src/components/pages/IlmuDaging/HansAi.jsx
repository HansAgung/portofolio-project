import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Send } from 'lucide-react';
import { getAiResponse } from '../../../data/aiKnowledge';
import Footer from '../../../components/Footer';

const SUGGESTIONS = [
  'Siapa Hans Agung?',
  'Apa keahlian Hans?',
  'Apa proyek terakhirnya?',
  'Di mana Hans tinggal?',
];

const HansAi = () => {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: 'Halo. Saya asisten virtual Hans Agung. Silakan ajukan pertanyaan seputar pengalaman, keahlian, atau proyek.',
    },
  ]);
  const [input, setInput] = useState('');

  const sendMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const reply = getAiResponse(trimmed);
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: trimmed },
      { role: 'ai', text: reply },
    ]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="bg-[#fafafa] dark:bg-[#0a0a0a] min-h-screen text-neutral-950 dark:text-[#fafafa] flex flex-col pt-16 transition-colors">
      <main className="flex-grow max-w-4xl mx-auto w-full px-6 py-16 flex flex-col justify-between space-y-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="space-y-3 border-b border-black/10 dark:border-white/10 pb-8">
            <Link
              to="/IlmuDaging"
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-500 hover:text-neutral-950 dark:hover:text-white transition-colors"
            >
              <ArrowLeft size={14} /> Back to Insights
            </Link>
            <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-neutral-950 dark:text-white">
              Tanya Jawab (Hans AI)
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Asisten tanya jawab singkat seputar profil, arsitektur, dan proyek Hans Agung.
            </p>
          </div>

          {/* Quick Suggestions */}
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => sendMessage(q)}
                className="px-3 py-1.5 text-xs font-mono border border-black/15 dark:border-white/15 text-neutral-600 dark:text-neutral-400 hover:border-black dark:hover:border-white hover:text-neutral-950 dark:hover:text-white transition-colors"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Chat Thread */}
          <div className="space-y-4 py-2">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xl px-4 py-3 text-sm leading-relaxed rounded-2xl ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-neutral-950 text-white dark:bg-white dark:text-black'
                      : 'rounded-bl-sm border border-black/10 dark:border-white/10 bg-white dark:bg-neutral-900 text-neutral-800 dark:text-neutral-200'
                  }`}
                >
                  <span className="block text-[10px] font-mono uppercase opacity-60 mb-1">
                    {msg.role === 'user' ? 'You' : 'Hans AI'}
                  </span>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border border-black/20 dark:border-white/20 bg-white dark:bg-transparent p-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Tulis pertanyaan..."
            className="flex-grow px-3 py-2 bg-transparent text-sm focus:outline-none text-neutral-950 dark:text-white placeholder:text-neutral-400"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-neutral-950 text-white dark:bg-white dark:text-black text-xs font-mono uppercase tracking-wider hover:opacity-85 transition-opacity"
          >
            Send <Send size={13} />
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default HansAi;
