import { motion } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  ShoppingBag, 
  Users, 
  Target, 
  TrendingUp, 
  DollarSign, 
  AlertCircle,
  Clock,
  BookOpen,
  PieChart,
  MapPin,
  Calendar
} from 'lucide-react';

export default function App() {
  const externalLink = "https://checkout.escalepay.com/9664098";
  const anchorLink = "#oferta";

  const fadeInUp = {
    initial: { opacity: 0, y: 10 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.4 }
  };

  return (
    <div className="min-h-screen">
      {/* 🟡 BARRA DE URGÊNCIA - Clean Minimal style */}
      <div className="bg-brand-secondary text-text-main py-3 px-4 sticky top-0 z-50 border-b-2 border-brand-secondary-dark font-bold text-xs md:text-sm uppercase tracking-wider text-center">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-4 items-center">
          <div className="flex items-center gap-1.5">
            <span className="text-orange-600">🔥</span>
            <span>Acesso imediato • Vagas abertas hoje • Começa ainda hoje</span>
          </div>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* 🧲 HERO SECTION - Centered Layout */}
        <section className="flex flex-col items-center mb-32">
          <motion.div 
            className="flex flex-col justify-center items-center text-center max-w-4xl"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-black text-brand-primary leading-[1.05] mb-8 tracking-tighter">
              Aprenda a começar um <span className="font-serif italic text-brand-primary/80">negócio</span> de bolo no pote do zero
            </h1>
            <p className="text-xl md:text-2xl text-text-muted leading-relaxed mb-12 max-w-2xl mx-auto font-light">
              Guia simples e prático para iniciantes que querem começar com pouco dinheiro e vender no bairro ou na escola.
            </p>

            <div className="mb-10 w-full flex justify-center">
              <a href="https://ibb.co/DD0T40dv" target="_blank" rel="noopener noreferrer">
                <img 
                  src="https://i.ibb.co/BV0FL0kQ/Chat-GPT-Image-18-de-abr-de-2026-09-09-32.png" 
                  alt="Negócio Bolo no Pote do Zero" 
                  className="rounded-xl shadow-2xl border border-brand-border max-w-md w-full"
                  referrerPolicy="no-referrer"
                />
              </a>
            </div>
            
            <motion.a 
              href={externalLink}
              className="bg-brand-primary hover:bg-brand-primary/95 transition-all text-white px-12 py-6 rounded-xl inline-flex items-center justify-center gap-3 text-xl font-display font-black shadow-2xl w-full md:w-auto tracking-tight"
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              👉 QUERO COMEÇAR AGORA
            </motion.a>
          </motion.div>
        </section>

        {/* INFO SECTION - Problem & Benefits Cards */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          <div className="space-y-6">
            {/* 🔥 PROBLEMA */}
            <motion.div 
              {...fadeInUp}
              className="bg-white border border-brand-border border-l-4 border-l-brand-accent rounded-2xl p-10 shadow-sm transition-all hover:shadow-md"
            >
              <h3 className="text-xs font-display font-black uppercase text-brand-accent mb-6 tracking-[0.2em] flex items-center gap-2">
                <XCircle size={16} /> A BARREIRA DO INÍCIO
              </h3>
              <p className="text-text-muted leading-relaxed font-normal text-lg">
                Muitos querem empreender, mas a dúvida de por onde começar e o medo de perder as economias travam o progresso. A falta de um plano claro faz com que excelentes oportunidades de negócio nunca saiam do papel.
              </p>
            </motion.div>

            {/* 🍰 SOLUÇÃO */}
            <motion.div 
              {...fadeInUp}
              className="bg-white border border-brand-border rounded-2xl p-10 shadow-sm transition-all hover:shadow-md"
            >
              <h3 className="text-xs font-display font-black uppercase text-brand-primary mb-6 tracking-[0.2em] flex items-center gap-2">
                <CheckCircle2 size={16} /> SUA ROTA DE SUCESSO
              </h3>
              <p className="text-text-muted leading-relaxed font-normal text-lg">
                Este guia é o seu mapa prático para transformar a sua cozinha numa fonte de rendimento. Criámos um método simples e adaptado à nossa realidade local para que possa começar hoje mesmo, com quase nada.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* 📦 O QUE VAI RECEBER */}
            <motion.div 
              {...fadeInUp}
              className="bg-white border border-brand-border rounded-2xl p-8 shadow-sm flex flex-col"
            >
              <h3 className="text-xs font-display font-black uppercase text-brand-primary mb-6 tracking-widest flex items-center gap-2">
                <ShoppingBag size={16} /> O QUE RECEBE
              </h3>
              <div className="space-y-4">
                {[
                  "Capital Inteligente: Como começar com quase nada",
                  "Receitas Lucrativas: Bolos de baixo custo e alta procura",
                  "Embalagem que Vende: Valorize o seu produto final",
                  "Calculadora de Lucro: Garanta a sua margem real",
                  "Plano de 7 Dias: Da cozinha à primeira venda"
                ].map((item, i) => {
                  const [title, desc] = item.split(": ");
                  return (
                    <div key={i} className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-sm font-display font-bold text-text-main">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-primary shrink-0" />
                        <span>{title}</span>
                      </div>
                      <p className="text-xs text-text-muted ml-3.5 leading-tight font-normal">
                        {desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* 🎯 PARA QUEM É */}
            <motion.div 
              {...fadeInUp}
              className="bg-white border border-brand-border rounded-2xl p-8 shadow-sm flex flex-col"
            >
              <h3 className="text-xs font-display font-black uppercase text-green-700 mb-6 tracking-widest flex items-center gap-2">
                <Target size={16} /> PARA QUEM É
              </h3>
              <div className="space-y-4">
                {[
                  "Jovens Ambiciosos: Conquiste a sua independência financeira",
                  "Iniciantes do Zero: Guia seguro para quem nunca vendeu",
                  "Pequenos Visionários: Inicie na sua escola ou bairro"
                ].map((item, i) => {
                  const [title, desc] = item.split(": ");
                  return (
                    <div key={i} className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-sm font-display font-bold text-text-main">
                        <div className="w-1.5 h-1.5 rounded-full bg-green-600 shrink-0" />
                        <span>{title}</span>
                      </div>
                      <p className="text-xs text-text-muted ml-3.5 leading-tight font-normal">
                        {desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* 💰 OFFER BOX / CTA FINAL */}
        <section id="oferta" className="max-w-3xl mx-auto scroll-mt-24 mb-32">
          <motion.div 
            {...fadeInUp}
            className="bg-[#fefce8] border-2 border-dashed border-yellow-600/40 rounded-3xl p-10 md:p-20 text-center shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
              <ShoppingBag size={200} />
            </div>
            <div className="text-brand-accent text-xs font-display font-black mb-6 uppercase tracking-[0.3em]">Oferta Limitada</div>
            <p className="text-sm font-display font-bold uppercase text-text-muted mb-6 tracking-wide">Acesso completo por apenas</p>
            
            <div className="mb-12">
              <div className="text-7xl md:text-9xl font-display font-black text-text-main tracking-tighter leading-none mb-4">199 MT</div>
              <p className="text-text-muted font-normal text-lg">Pagamento único • Entrega via WhatsApp/Email</p>
            </div>

            <motion.a 
              href={externalLink}
              className="bg-brand-primary hover:bg-brand-primary/95 transition-all text-white w-full py-6 rounded-xl flex items-center justify-center gap-3 text-xl font-display font-black shadow-2xl tracking-tight"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              👉 CLIQUE AQUI PARA COMEÇAR AGORA
            </motion.a>
            
            <p className="mt-8 text-xs text-text-muted italic opacity-70">
              💬 Este é um guia prático feito para a nossa realidade local.
            </p>
          </motion.div>
          
          <motion.div {...fadeInUp} className="mt-8 text-center text-xs text-text-muted font-bold opacity-60">
            <p>⚠️ Recebes o guia diretamente após o pagamento. Seguro e rápido.</p>
          </motion.div>
        </section>
      </main>

      <footer className="py-12 text-center text-text-muted text-xs border-t border-brand-border">
        <p>&copy; {new Date().getFullYear()} Guia Bolo no Pote. Simplicidade e Resultados.</p>
      </footer>
    </div>
  );
}
