"use client";

import { useState, useEffect, FormEvent } from 'react';
import { Mail, Code2, Terminal, ChevronRight, Bot, Sparkles, Send, Loader2, type LucideIcon } from 'lucide-react';

interface ProgrammerCardProps {
  name: string;
  role: string;
  bio: string;
  icon: LucideIcon;
  skills: string[];
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#0f172a]/90 backdrop-blur-md shadow-lg py-4 border-b border-gray-800' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#0F8A53] to-[#4FD89B] flex items-center justify-center group-hover:shadow-[0_0_15px_#00B877] transition-all duration-500">
            <span className="text-white font-bold text-lg">J</span>
          </div>
          <span className="text-white font-bold text-xl tracking-wider">Jade<span className="text-[#00B877]">Vulpine</span></span>
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-300">
          <a href="#inicio" className="hover:text-[#00B877] transition-colors">Apresentação</a>
          <a href="#quem-somos" className="hover:text-[#00B877] transition-colors">Quem Somos</a>
          <a href="#vulpine-ai" className="hover:text-[#00B877] transition-colors flex items-center gap-1"><Sparkles size={14}/> Terminal IA</a>
          <a href="#contatos" className="hover:text-[#00B877] transition-colors">Contatos</a>
        </div>
        <button className="md:hidden text-gray-300 hover:text-[#00B877]">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0f172a] pt-20">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00B877]/10 rounded-full blur-[100px] animate-pulse-slow pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#0F8A53]/20 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-[#00B877]/30 bg-[#00B877]/10 text-[#4FD89B] text-sm font-semibold tracking-wide animate-fade-in-up">
          Inovação & Código
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          Construindo o <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#4FD89B] via-[#00B877] to-[#0F8A53]">
            Futuro Digital
          </span>
        </h1>
        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          Somos a Jade Vulpine. Transformamos ideias complexas em experiências web fluidas, modernas e de alta performance.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <a href="#quem-somos" className="px-8 py-3 rounded-lg bg-[#00B877] text-white font-medium hover:bg-[#0F8A53] hover:shadow-[0_0_20px_rgba(0,184,119,0.4)] transition-all duration-300 flex items-center justify-center gap-2">
            Conheça o Time <ChevronRight size={18} />
          </a>
          <a href="#vulpine-ai" className="px-8 py-3 rounded-lg bg-[#1e293b] text-gray-300 font-medium border border-gray-700 hover:border-[#00B877]/50 hover:text-[#4FD89B] transition-all duration-300 flex items-center justify-center gap-2">
            <Terminal size={18} /> Acessar IA
          </a>
        </div>
      </div>
    </section>
  );
};

const ProgrammerCard = ({ name, role, bio, icon: Icon, skills }: ProgrammerCardProps) => (
  <div className="group relative bg-[#1e293b] rounded-2xl p-8 border border-gray-800 hover:border-[#00B877]/50 transition-all duration-500 hover:-translate-y-2">
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-[#00B877]/0 to-[#00B877]/0 group-hover:from-[#00B877]/5 group-hover:to-transparent transition-all duration-500 pointer-events-none"></div>
    
    <div className="flex items-start gap-4 mb-6">
      <div className="w-16 h-16 rounded-xl bg-[#0f172a] border border-gray-700 flex items-center justify-center text-[#4FD89B] group-hover:text-white group-hover:bg-[#00B877] transition-all duration-300 shadow-lg group-hover:shadow-[0_0_15px_rgba(0,184,119,0.5)]">
        <Icon size={32} />
      </div>
      <div>
        <h3 className="text-2xl font-bold text-white mb-1">{name}</h3>
        <p className="text-[#00B877] font-medium text-sm">{role}</p>
      </div>
    </div>
    
    <p className="text-gray-400 mb-6 leading-relaxed">
      {bio}
    </p>
    
    <div className="flex flex-wrap gap-2 mb-8">
      {skills.map((skill, index) => (
        <span key={index} className="text-xs font-medium px-3 py-1 bg-[#0f172a] text-gray-300 border border-gray-700 rounded-full">
          {skill}
        </span>
      ))}
    </div>
    
    <button className="w-full py-3 rounded-lg border border-[#00B877]/30 text-[#4FD89B] font-medium hover:bg-[#00B877] hover:text-white hover:border-[#00B877] transition-all duration-300">
      Ver Portfólio
    </button>
  </div>
);

const Team = () => {
  const programmers: ProgrammerCardProps[] = [
    {
      name: "Vini",
      role: "Desenvolvedor Frontend / UI",
      bio: "Especialista em criar interfaces visuais impactantes e animações fluidas. Foco em React, acessibilidade e experiência do usuário (UX) com atenção aos mínimos detalhes estéticos.",
      icon: Code2,
      skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"]
    },
    {
      name: "Dev 02",
      role: "Engenheiro Backend",
      bio: "Arquiteto de sistemas robustos e APIs escaláveis. Apaixonado por performance, segurança de dados e criação de lógicas complexas que funcionam perfeitamente nos bastidores.",
      icon: Terminal,
      skills: ["Node.js", "Python", "PostgreSQL", "Docker"]
    }
  ];

  return (
    <section id="quem-somos" className="py-24 bg-[#111827] relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Os <span className="text-[#00B877]">Desenvolvedores</span></h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[#0F8A53] to-[#4FD89B] mx-auto rounded-full"></div>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A dupla por trás do código. Combinamos design inovador com engenharia sólida para entregar os melhores resultados.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {programmers.map((prog, index) => (
            <ProgrammerCard key={index} {...prog} />
          ))}
        </div>
      </div>
    </section>
  );
};

const VulpineAI = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const askGemini = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setLoading(true);
    setError('');
    
    const apiKey = ""; 
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

    const systemPrompt = `Você é a "Vulpine AI", o sistema central de IA do estúdio Jade Vulpine, operado pelo Vini e seu parceiro dev. Responda como um terminal de computador amigável, direto, em português do Brasil (máx 3 frases).`;

    const payload = {
      contents: [{ parts: [{ text: prompt }] }],
      systemInstruction: { parts: [{ text: systemPrompt }] }
    };

    try {
      let res = null;
      for (let i = 0; i < 5; i++) {
        res = await fetch(url, {
          method: 'POST',
          body: JSON.stringify(payload),
          headers: { 'Content-Type': 'application/json' }
        });
        if (res.ok) break;
        await new Promise(r => setTimeout(r, 1000 * Math.pow(2, i)));
      }

      if (!res || !res.ok) throw new Error('Falha de conexão.');

      const data = await res.json();
      const textResponse = data.candidates?.[0]?.content?.parts?.[0]?.text;
      
      setResponse(textResponse || "ERRO: Processamento falhou.");
    } catch (err) {
      console.error(err);
      setError("SISTEMA OFFLINE. Falha ao comunicar com os servidores centrais.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="vulpine-ai" className="py-24 bg-[#0f172a] relative border-y border-gray-800">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[#00B877]/5 rounded-full blur-[150px] pointer-events-none"></div>

      <div className="container mx-auto px-6 md:px-12 max-w-5xl relative z-10">
        
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4 flex items-center justify-center gap-3">
            <Bot className="text-[#00B877]" size={32} /> Terminal <span className="text-[#00B877]">Vulpine.OS</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Acesse nosso sistema de Inteligência Artificial integrado para sanar dúvidas sobre nossa stack, projetos ou metodologias.
          </p>
        </div>

        <div className="bg-[#1e293b]/80 backdrop-blur-md rounded-2xl border border-gray-700 shadow-2xl overflow-hidden flex flex-col">
          
          <div className="bg-[#0f172a] px-6 py-4 border-b border-gray-700 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-[#4FD89B]" />
              <span className="text-gray-300 font-mono text-sm tracking-widest">vulpine-ai@root:~</span>
            </div>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
              <div className={`w-3 h-3 rounded-full bg-[#00B877] ${loading ? 'animate-pulse shadow-[0_0_8px_#00B877]' : ''}`}></div>
            </div>
          </div>

          <div className="p-6 md:p-8 flex flex-col gap-6">
            
            <div className="bg-[#050A0F] rounded-xl p-6 min-h-[250px] flex flex-col border border-gray-800 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] relative overflow-hidden font-mono text-[#4FD89B]">
              <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.25)_50%)] bg-[length:100%_4px] opacity-30"></div>
              
              {!response && !loading && !error && (
                <div className="mt-auto">
                  <p className="text-gray-500 mb-2"># Conexão estabelecida. Gemini Engine [OK]</p>
                  <p>{'>'} SISTEMA INICIADO.</p>
                  <p>{'>'} AGUARDANDO COMANDO DO USUÁRIO...</p>
                  <span className="animate-blink text-[#00B877] font-bold">_</span>
                </div>
              )}
              
              {loading && (
                <div className="mt-auto flex items-center gap-3 text-[#00B877]">
                  <Loader2 className="animate-spin" size={20} />
                  <span>PROCESSANDO REQUISIÇÃO...</span>
                </div>
              )}
              
              {error && (
                <div className="mt-auto text-red-400">
                  <p>{'>'} ERRO CRÍTICO:</p>
                  <p>{error}</p>
                  <span className="animate-blink">_</span>
                </div>
              )}
              
              {response && !loading && !error && (
                <div className="mt-auto leading-relaxed whitespace-pre-wrap">
                  <p className="text-gray-500 mb-2"># Resposta recebida</p>
                  <p className="text-[#00B877] mb-1">{'>'} VULPINE.OS DIZ:</p>
                  <p className="text-gray-200">{response}</p>
                  <span className="animate-blink mt-2 inline-block text-[#00B877] font-bold">_</span>
                </div>
              )}
            </div>

            <form onSubmit={askGemini} className="flex gap-3">
              <div className="relative flex-1">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#00B877] font-mono font-bold">{'>'}</span>
                <input 
                  type="text" 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="DIGITE SEU COMANDO..."
                  className="w-full bg-[#0f172a] border border-gray-700 rounded-xl py-4 pl-10 pr-4 text-[#4FD89B] font-mono outline-none focus:border-[#00B877] focus:ring-1 focus:ring-[#00B877] transition-all placeholder-gray-600 shadow-inner"
                  disabled={loading}
                />
              </div>
              <button 
                type="submit"
                disabled={loading || !prompt.trim()}
                className="bg-[#00B877] text-white px-6 rounded-xl hover:bg-[#0F8A53] hover:shadow-[0_0_15px_rgba(0,184,119,0.4)] transition-all disabled:opacity-50 disabled:hover:shadow-none disabled:cursor-not-allowed flex items-center justify-center gap-2 font-bold"
              >
                <Send size={18} />
                <span className="hidden sm:inline">Enviar</span>
              </button>
            </form>

          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contatos" className="bg-[#0f172a] pt-16 pb-8 relative overflow-hidden border-t border-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 items-center mb-12">
          
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white mb-4">Fale Conosco</h3>
            <p className="text-gray-400 mb-6">Pronto para iniciar seu próximo projeto? Mande-nos uma mensagem.</p>
            <div className="flex gap-4 justify-center md:justify-start">
              <a href="#" className="w-10 h-10 rounded-full bg-[#1e293b] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#00B877] transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,184,119,0.4)]">
                <Mail size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#1e293b] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#00B877] transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,184,119,0.4)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#1e293b] flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#00B877] transition-all duration-300 hover:shadow-[0_0_10px_rgba(0,184,119,0.4)]">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center group">
            <div className="relative w-40 h-40 flex items-center justify-center bg-[#1e293b]/50 rounded-full border border-gray-800 group-hover:border-[#00B877]/50 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(0,184,119,0.2)]">
               <div className="text-[#4FD89B] flex flex-col items-center">
                  <img src="/image_63befc.png" alt="Raposa Jade Vulpine" className="w-24 h-auto opacity-80 hover:opacity-100 transition-opacity drop-shadow-[0_0_15px_rgba(0,184,119,0.2)]" />
               </div>
            </div>
          </div>

          <div className="text-center md:text-right">
            <h3 className="text-xl font-bold text-white mb-4">Links Rápidos</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#inicio" className="hover:text-[#4FD89B] transition-colors">Apresentação</a></li>
              <li><a href="#quem-somos" className="hover:text-[#4FD89B] transition-colors">Nossos Portfólios</a></li>
              <li><a href="#vulpine-ai" className="hover:text-[#4FD89B] transition-colors">Terminal IA</a></li>
            </ul>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-gray-800 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Jade Vulpine Studio. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-[#0f172a] text-gray-100 font-sans selection:bg-[#00B877]/30 selection:text-white">
      <style dangerouslySetInnerHTML={{__html: `
        body {
          background-color: #0f172a;
          color: #f3f4f6;
          margin: 0;
          padding: 0;
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseSlow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.05); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
          opacity: 0;
        }
        .animate-pulse-slow {
          animation: pulseSlow 4s ease-in-out infinite;
        }
        .animate-blink {
          animation: blink 1s step-end infinite;
        }
        html { scroll-behavior: smooth; }
      `}} />
      <Navbar />
      <Hero />
      <Team />
      <VulpineAI />
      <Footer />
    </div>
  );
}