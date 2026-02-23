/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Youtube, 
  Mail, 
  Phone, 
  MapPin, 
  Music, 
  Mic2, 
  Calendar, 
  ChevronRight, 
  Play,
  Star,
  Users,
  Award,
  Menu,
  X
} from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'INÍCIO', href: '#inicio' },
    { name: 'MÚSICA', href: '#musica' },
    { name: 'BIOGRAFIA', href: '#biografia' },
    { name: 'AGENDA', href: '#agenda' },
    { name: 'CONTATO', href: '#contato' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-dark-bg/90 backdrop-blur-md py-4 border-b border-neon-pink/20' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#inicio" className="text-2xl font-display tracking-tighter text-neon-pink italic text-glow-pink">
          NICOLE CAMPOS
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm font-medium tracking-widest hover:text-neon-pink transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-dark-bg border-b border-neon-pink/20 py-8 px-6 flex flex-col space-y-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium tracking-widest hover:text-neon-pink transition-colors"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  const heroVideoUrl = "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/grok-video-d6d6ab7f-6aac-4391-95f1-94597a3e1042.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvZ3Jvay12aWRlby1kNmQ2YWI3Zi02YWFjLTQzOTEtOTVmMS05NDU5N2EzZTEwNDIubXA0IiwiaWF0IjoxNzcxODgwNDcxLCJleHAiOjE4MDM0MTY0NzF9.I3TM4_oLSGlSlQCcsq13iHAgz6NIcrahsVXfYfaqPvI";

  return (
    <section id="inicio" className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        >
          <source src={heroVideoUrl} type="video/mp4" />
        </video>
        {/* Overlays for synthwave feel and readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg/60 via-transparent to-dark-bg z-[1]"></div>
        <div className="absolute inset-0 bg-dark-bg/20 z-[1]"></div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 grid-bg grid-perspective opacity-20 z-[2]"></div>
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-neon-pink/10 rounded-full blur-[120px] z-[1]"></div>
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-neon-blue font-serif italic text-lg md:text-xl tracking-widest mb-4 uppercase">
            Voz que emociona • Performance que transforma
          </h2>
          <h1 className="text-6xl md:text-9xl font-display tracking-tighter mb-8 text-glow-pink">
            NICOLE <br className="md:hidden" /> CAMPOS
          </h1>
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-12">
            <a 
              href="#contato" 
              className="px-8 py-4 bg-neon-pink text-white font-bold rounded-full hover:bg-neon-pink/80 transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,0,255,0.4)]"
            >
              AGENDE UM SHOW
            </a>
            <a 
              href="#contato" 
              className="px-8 py-4 border border-neon-blue text-neon-blue font-bold rounded-full hover:bg-neon-blue/10 transition-all hover:scale-105"
            >
              CONTATO PARA EVENTOS
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const MusicSection = () => {
  const videoUrls = [
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/nicole%20video%204.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvbmljb2xlIHZpZGVvIDQubXA0IiwiaWF0IjoxNzcxODczNTcxLCJleHAiOjE4MDM0MDk1NzF9.1l1vdajq1Wq9HnJruLy2W5I4tAG49EUa1JPLuKLaTPM",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/nicole%20video%203.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvbmljb2xlIHZpZGVvIDMubXA0IiwiaWF0IjoxNzcxODczNTk5LCJleHAiOjE4MDM0MDk1OTl9.qi6tiWkZKT1x7Mcc9V2Zx4hp6XCIURIuMnyRa4m_cZE",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/nicole%20video%206.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvbmljb2xlIHZpZGVvIDYubXA0IiwiaWF0IjoxNzcxODczNjY4LCJleHAiOjE4MDM0MDk2Njh9.3Oz_F5Lcpn58rxGMx6Cpr3BYgGSfEZ4TIouWnskf05Y"
  ];

  return (
    <section id="musica" className="py-24 px-6 relative overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0 flex">
        {videoUrls.map((url, index) => (
          <div key={index} className="relative flex-1 h-full overflow-hidden border-x border-white/5">
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            >
              <source src={url} type="video/mp4" />
            </video>
          </div>
        ))}
        <div className="absolute inset-0 bg-dark-bg/60 z-[1]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-neon-pink font-serif italic text-xl mb-2">Ouça Agora</h2>
            <h3 className="text-4xl md:text-6xl font-display tracking-tight">MÚSICA & PERFORMANCE</h3>
            <p className="text-white/60 mt-4 max-w-xl">
              Conheça um pouco da voz da artista e inscreva-se no canal para não perder nenhuma novidade.
            </p>
          </div>
          <a href="https://www.youtube.com/@_nicoleccampos" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-neon-blue hover:underline">
            VER CANAL NO YOUTUBE <ChevronRight size={20} />
          </a>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Latest Release Card */}
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="relative group overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 flex flex-col md:flex-row gap-8 items-center"
          >
            <a 
              href="https://youtu.be/l0Eg2GIjVwY" 
              target="_blank" 
              rel="noreferrer" 
              className="relative w-full md:w-80 aspect-video rounded-2xl overflow-hidden shadow-2xl block"
            >
              <img 
                src="https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/Captura%20de%20tela%202026-02-23%20162820.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvQ2FwdHVyYSBkZSB0ZWxhIDIwMjYtMDItMjMgMTYyODIwLnBuZyIsImlhdCI6MTc3MTg3NzEzOCwiZXhwIjoxODAzNDEzMTM4fQ.0Hv5knHjnpCdtJdZMQLltbXWCFdmI9hBz2jnMMVuAy4" 
                alt="Rehab - Amy Wine House (minha versão)" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Play className="text-white fill-white" size={48} />
              </div>
            </a>
            <div className="flex-1 text-center md:text-left">
              <span className="text-xs font-bold tracking-[0.3em] text-neon-purple uppercase mb-2 block">Último Lançamento</span>
              <h4 className="text-3xl font-display mb-4">REHAB - AMY WINE HOUSE (MINHA VERSÃO)</h4>
              <p className="text-white/60 mb-8 text-sm italic">"Uma releitura emocionante e autêntica do clássico de Amy Winehouse."</p>
              <motion.a 
                href="https://youtu.be/l0Eg2GIjVwY" 
                target="_blank" 
                rel="noreferrer"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.4)]"
              >
                <Youtube size={20} /> ASSISTIR NO YOUTUBE
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const BioSection = () => {
  const stats = [
    { icon: <Mic2 className="text-neon-pink" />, label: 'Shows Realizados', value: '100+' },
    { icon: <Calendar className="text-neon-blue" />, label: 'Anos de Carreira', value: '10' },
    { icon: <Users className="text-neon-purple" />, label: 'Seguidores', value: '50k+' },
  ];

  return (
    <section id="biografia" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-neon-blue font-serif italic text-xl mb-2">Biografia</h2>
          <h3 className="text-4xl md:text-6xl font-display tracking-tight mb-8">A VOZ POR TRÁS <br /> DA EMOÇÃO</h3>
          
          <div className="space-y-6 text-white/80 text-lg leading-relaxed max-w-3xl mx-auto">
            <p>
              Nicole Campos é uma cantora solo que transcende gêneros musicais, combinando técnica vocal impecável com uma presença de palco magnética e emocionalmente envolvente.
            </p>
            <p>
              Com anos de experiência em apresentações ao vivo, Nicole desenvolveu um estilo único que une influências da <span className="text-neon-pink font-bold">MPB, do pop, R&B, Jazz, Blues, Samba e Reggae</span>.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mt-12">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex justify-center mb-3">{stat.icon}</div>
                <div className="text-3xl font-display text-white mb-1">{stat.value}</div>
                <div className="text-xs uppercase tracking-widest text-white/40">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  const services = [
    { title: 'Eventos Corporativos', desc: 'Sofisticação e energia para sua marca.' },
    { title: 'Casamentos e Festas', desc: 'A trilha sonora perfeita para o seu grande dia.' },
    { title: 'Festivais e Shows', desc: 'Performance magnética para grandes palcos.' },
    { title: 'Gravações e Projetos', desc: 'Voz versátil para estúdio e colaborações.' },
  ];

  return (
    <section className="py-24 px-6 bg-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-neon-purple font-serif italic text-xl mb-2">Serviços</h2>
          <h3 className="text-4xl md:text-6xl font-display tracking-tight mb-6">DISPONÍVEL PARA</h3>
          <p className="max-w-2xl mx-auto text-white/60">
            Nicole oferece um repertório diversificado e adaptável, garantindo uma performance inesquecível que conecta profundamente com cada audiência.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl border border-white/10 bg-black/40 hover:border-neon-blue/50 transition-colors group"
            >
              <div className="w-12 h-12 rounded-2xl bg-neon-blue/10 flex items-center justify-center mb-6 group-hover:bg-neon-blue group-hover:text-black transition-colors">
                <Star size={24} />
              </div>
              <h4 className="text-xl font-display mb-3">{service.title}</h4>
              <p className="text-sm text-white/40">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contato" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-neon-pink font-serif italic text-xl mb-2">Entre em Contato</h2>
          <h3 className="text-4xl md:text-6xl font-display tracking-tight mb-8">VAMOS CRIAR ALGO <br /> INESQUECÍVEL</h3>
          
          <div className="space-y-8 mt-12">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-neon-pink/10 flex items-center justify-center text-neon-pink border border-neon-pink/20">
                <Mail size={24} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-white/40 mb-1">E-mail</div>
                <div className="text-xl font-medium">contato@nicolecampos.com</div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-neon-blue/10 flex items-center justify-center text-neon-blue border border-neon-blue/20">
                <Phone size={24} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-white/40 mb-1">Telefone</div>
                <div className="text-xl font-medium">87 9 9622 5813</div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="w-14 h-14 rounded-full bg-neon-purple/10 flex items-center justify-center text-neon-purple border border-neon-purple/20">
                <MapPin size={24} />
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-white/40 mb-1">Localização</div>
                <div className="text-xl font-medium">São Paulo, Brasil</div>
              </div>
            </div>
          </div>

          <div className="flex gap-6 mt-16">
            <a href="https://instagram.com" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-neon-pink hover:text-white transition-all">
              <Instagram size={24} />
            </a>
            <a href="https://youtube.com" className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-neon-pink hover:text-white transition-all">
              <Youtube size={24} />
            </a>
          </div>
        </div>

        <div className="bg-white/5 p-10 rounded-3xl border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 mb-6 border border-green-500/30">
            <Phone size={40} />
          </div>
          <h4 className="text-2xl font-display mb-4">CONTATO DIRETO</h4>
          <p className="text-white/60 mb-8 max-w-xs">
            Me chame no WhatsApp para contratar shows ou conversar sobre parcerias.
          </p>
          <a 
            href="https://wa.me/5587996225813?text=Olá Nicole, gostaria de falar sobre contratar um show ou parceria." 
            target="_blank" 
            rel="noreferrer"
            className="w-full py-4 bg-green-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-[0_0_20px_rgba(22,163,74,0.3)] flex items-center justify-center gap-3 uppercase tracking-widest"
          >
            <Phone size={20} /> CHAMAR NO WHATSAPP
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-2xl font-display tracking-tighter text-neon-pink italic">
          NICOLE CAMPOS
        </div>
        <div className="text-white/40 text-sm text-center md:text-right">
          © {new Date().getFullYear()} Nicole Campos. Todos os direitos reservados. <br />
          Desenvolvido com paixão pela música.
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-white/60 hover:text-neon-pink transition-colors">Privacidade</a>
          <a href="#" className="text-white/60 hover:text-neon-pink transition-colors">Termos</a>
        </div>
      </div>
    </footer>
  );
};

const AgendaSection = () => {
  const shows = [
    { date: 'Em Breve', city: 'São Paulo, SP', venue: 'Novas datas serão anunciadas' },
  ];

  return (
    <section id="agenda" className="py-24 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-neon-blue font-serif italic text-xl mb-2">Agenda</h2>
          <h3 className="text-4xl md:text-6xl font-display tracking-tight mb-6">PRÓXIMOS SHOWS</h3>
        </div>

        <div className="space-y-4">
          {shows.map((show, idx) => (
            <div key={idx} className="flex flex-col md:flex-row items-center justify-between p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-neon-pink/50 transition-colors group">
              <div className="flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
                <div className="text-2xl font-display text-neon-pink group-hover:text-glow-pink transition-all">
                  {show.date}
                </div>
                <div>
                  <div className="text-xl font-bold">{show.venue}</div>
                  <div className="text-white/40 text-sm uppercase tracking-widest">{show.city}</div>
                </div>
              </div>
              <button className="mt-6 md:mt-0 px-6 py-2 border border-white/20 rounded-full text-sm hover:bg-white hover:text-black transition-all">
                AGENDAR
              </button>
            </div>
          ))}
        </div>
        
        <p className="text-center mt-12 text-white/40 italic">
          Interessado em levar o show da Nicole para sua cidade? <a href="#contato" className="text-neon-pink hover:underline">Entre em contato</a>.
        </p>
      </div>
    </section>
  );
};

const SocialSection = () => {
  const socialImages = [
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/Captura%20de%20tela%202026-02-23%20171531.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvQ2FwdHVyYSBkZSB0ZWxhIDIwMjYtMDItMjMgMTcxNTMxLnBuZyIsImlhdCI6MTc3MTg3NzgyOSwiZXhwIjoxODAzNDEzODI5fQ.2584u0UpJK2hrtiBtwaL4TAQWB93K7SyKL_i9_I4lXQ",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/Captura%20de%20tela%202026-02-23%20171501.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvQ2FwdHVyYSBkZSB0ZWxhIDIwMjYtMDItMjMgMTcxNTAxLnBuZyIsImlhdCI6MTc3MTg3Nzg0NywiZXhwIjoxODAzNDEzODQ3fQ.S7QatB4-Tv9N7FKOZvnZU-7_7ya_gUFE7XD2F_r5nSo",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/Captura%20de%20tela%202026-02-23%20171417.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvQ2FwdHVyYSBkZSB0ZWxhIDIwMjYtMDItMjMgMTcxNDE3LnBuZyIsImlhdCI6MTc3MTg3Nzg2MCwiZXhwIjoxODAzNDEzODYwfQ.bAswvkdTfqyTFOhG77A3zjNzZ2cUiQc0b6HTy2h0TnI",
    "https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/Captura%20de%20tela%202026-02-23%20171609.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvQ2FwdHVyYSBkZSB0ZWxhIDIwMjYtMDItMjMgMTcxNjA5LnBuZyIsImlhdCI6MTc3MTg3Nzg5MiwiZXhwIjoxODAzNDEzODkyfQ.Mmm5jSxXDSt1K0obu_Jr4E-U17Cmf3Pjq-jFkK-aQCc"
  ];

  // Duplicate images for seamless loop
  const marqueeImages = [...socialImages, ...socialImages, ...socialImages];

  return (
    <section id="redes" className="py-24 bg-black/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-neon-pink font-serif italic text-xl mb-2">Siga nas Redes</h2>
        <h3 className="text-4xl md:text-6xl font-display tracking-tight mb-8">CONECTE-SE COMIGO</h3>
        
        <div className="flex flex-wrap justify-center gap-6">
          <a 
            href="https://www.youtube.com/@_nicoleccampos" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-3 px-8 py-3 bg-red-600/10 border border-red-600/30 text-red-500 rounded-full hover:bg-red-600 hover:text-white transition-all font-bold"
          >
            <Youtube size={24} /> YOUTUBE
          </a>
          <a 
            href="https://instagram.com/_nicoleccampos" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-3 px-8 py-3 bg-neon-pink/10 border border-neon-pink/30 text-neon-pink rounded-full hover:bg-neon-pink hover:text-white transition-all font-bold"
          >
            <Instagram size={24} /> INSTAGRAM
          </a>
          <a 
            href="https://tiktok.com/@_nicoleccampos" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-3 px-8 py-3 bg-white/10 border border-white/30 text-white rounded-full hover:bg-white hover:text-black transition-all font-bold"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
            </svg> TIKTOK
          </a>
        </div>
      </div>

      {/* Marquee Container */}
      <div className="relative flex overflow-hidden py-10">
        <motion.div 
          className="flex gap-6 whitespace-nowrap"
          animate={{ x: [0, -1920] }}
          transition={{ 
            repeat: Infinity, 
            duration: 30, 
            ease: "linear" 
          }}
        >
          {marqueeImages.map((img, idx) => (
            <div key={idx} className="w-80 h-80 rounded-2xl overflow-hidden border border-white/10 flex-shrink-0 shadow-2xl">
              <img 
                src={img} 
                alt={`Social ${idx}`} 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const VideoInterviewSection = () => {
  return (
    <section className="py-24 px-6 bg-black/20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-neon-blue font-serif italic text-xl mb-2">Entrevista</h2>
          <h3 className="text-4xl md:text-6xl font-display tracking-tight mb-6">CONHEÇA A ARTISTA</h3>
        </div>
        <div className="max-w-sm mx-auto relative aspect-[9/16] rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,255,255,0.1)]">
          <video 
            controls 
            className="w-full h-full object-cover"
          >
            <source src="https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/nicole%20entrevista.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvbmljb2xlIGVudHJldmlzdGEubXA0IiwiaWF0IjoxNzcxODc5NDAwLCJleHAiOjE4MDM0MTU0MDB9.NeQHdWQ9SfBIGGW7Jg3atO86nJH9APrirNxI-dGEkQs" type="video/mp4" />
            Seu navegador não suporta vídeos.
          </video>
        </div>
      </div>
    </section>
  );
};

const BandVideoSection = () => {
  return (
    <section className="py-24 px-6 bg-black/40">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-neon-purple font-serif italic text-xl mb-2">Performance</h2>
          <h3 className="text-4xl md:text-6xl font-display tracking-tight mb-6">TOCANDO COM BANDA</h3>
        </div>
        <div className="relative aspect-video rounded-3xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(255,0,255,0.1)]">
          <video 
            controls 
            className="w-full h-full object-cover"
          >
            <source src="https://ophugihxmlphgcryuode.supabase.co/storage/v1/object/sign/inova7/nicole%20banda.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82NjhkNTkyYi05MDM0LTRjNjgtYmI3Ny03YzYzYTA2NTM0OTAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbm92YTcvbmljb2xlIGJhbmRhLm1wNCIsImlhdCI6MTc3MTg3OTU0NCwiZXhwIjoxODAzNDE1NTQ0fQ.nsdWJoJgXqi5sCJAmKYWiI0btTINna6OzlWh-xkutNw" type="video/mp4" />
            Seu navegador não suporta vídeos.
          </video>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg selection:bg-neon-pink selection:text-white">
      <Navbar />
      <Hero />
      <MusicSection />
      <BioSection />
      <VideoInterviewSection />
      <AgendaSection />
      <SocialSection />
      <ServicesSection />
      <BandVideoSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
