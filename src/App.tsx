/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Copy, Zap, Target, Lock, Crown, ChevronRight, CheckCircle2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase';

export default function App() {
  const [clickedOnce, setClickedOnce] = useState(false);
  const [copied, setCopied] = useState(false);
  const paywallRef = useRef<HTMLDivElement>(null);

  const registerClickEvent = async (actionDesc: string) => {
    try {
      // You can uncomment/modify this once your table structure is ready:
      // await supabase.from('events').insert([{ action: actionDesc, created_at: new Date().toISOString() }]);
      console.log(`[Supabase Integration] Event registered: ${actionDesc}`);
    } catch (error) {
      console.error('Error logging to Supabase:', error);
    }
  };

  const handleMainAction = async () => {
    if (!clickedOnce) {
      setClickedOnce(true);
      
      // Register interaction in Supabase
      await registerClickEvent('clicked_free_roleta_reveal_paywall');

      // Let React render the new state, then scroll
      setTimeout(() => {
        paywallRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      // Register interaction in Supabase
      await registerClickEvent('clicked_affiliate_redirect');

      // Second click: redirect
      window.open('https://example.com/roleta-gratuita-affiliate', '_blank');
    }
  };

  const copyPix = async () => {
    navigator.clipboard.writeText('00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-42661417400052040000530398654045.005802BR5913Lucas Authier6009Sao Paulo62070503***63041234');
    setCopied(true);
    
    // Register interaction in Supabase
    await registerClickEvent('copied_pix_code');

    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#CCFF00] selection:text-black pb-24 overflow-x-hidden">
      {/* Background Alien Tech Elements */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-[#00FFFF]/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute top-[30%] right-[-10%] w-[50vw] h-[50vw] bg-[#CCFF00]/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-[20%] w-[30vw] h-[30vw] bg-[#f59e0b]/10 blur-[120px] rounded-full mix-blend-screen" />
        {/* We use a simple CSS based noise pattern if image is not guaranteed */}
      </div>

      <div className="relative z-10">
        {/* Banner de Urgência */}
        <div className="bg-gradient-to-r from-[#22c55e]/20 via-[#CCFF00]/30 to-[#22c55e]/20 border-b border-[#CCFF00]/30 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-md mx-auto px-4 py-2 flex items-center justify-center space-x-2">
            <Zap className="w-4 h-4 text-[#CCFF00] animate-pulse" />
            <p className="text-sm font-medium text-white text-center tracking-tight">
              <span className="font-bold text-[#CCFF00]">Vagas limitadas:</span> Bônus de 100 giros ativo agora
            </p>
          </div>
        </div>

        <main className="max-w-md mx-auto px-4 pt-8 pb-12 flex flex-col gap-6">
          
          {/* Headline de Autoridade */}
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-[#00FFFF] mb-2 backdrop-blur-sm">
              <Target className="w-3.5 h-3.5" />
              <span>SISTEMA VALIDADO</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold leading-tight tracking-tight">
              Acesso Exclusivo ao{' '}
              <span className="bg-[linear-gradient(110deg,#22c55e,45%,#faffdc,55%,#CCFF00)] bg-[length:250%_100%] bg-clip-text text-transparent italic animate-[shine_6s_linear_infinite] drop-shadow-[0_0_12px_rgba(204,255,0,0.2)]">
                Método de Roleta Gratuita
              </span>
            </h1>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Você recebeu acesso ao método para gerar resultados entre <strong className="text-white">R$ 40,00 e R$ 60,00</strong> sem necessidade de investimento inicial.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-4">
            
            {/* Aba Roleta Gratuita Pro (Tutorial) - Bento Style */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative p-5 rounded-3xl bg-green-950/20 border border-green-500/20 backdrop-blur-xl overflow-hidden group"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#22c55e]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex items-center justify-between mb-4 border-b border-green-500/20 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#22c55e]/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5 text-[#22c55e]" />
                  </div>
                  <h2 className="font-bold text-lg text-white">Roleta Gratuita Pro</h2>
                </div>
                <span className="text-xs font-mono font-bold text-black bg-[#CCFF00] px-2 py-1 rounded">100% FREE</span>
              </div>
              
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-[#22c55e] text-black font-bold flex items-center justify-center text-xs shrink-0">1</div>
                    <div className="w-0.5 h-full bg-white/10 my-1" />
                  </div>
                  <div className="pb-2">
                    <p className="text-sm text-zinc-300 font-medium pt-0.5">Realizar cadastro rápido e seguro na plataforma.</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-[#22c55e] text-black font-bold flex items-center justify-center text-xs shrink-0">2</div>
                    <div className="w-0.5 h-full bg-white/10 my-1" />
                  </div>
                  <div className="pb-2">
                    <p className="text-sm text-zinc-300 font-medium pt-0.5">Localizar e ativar o bônus <span className="text-white font-bold italic">"Fortune Rabbit – 100 Giros"</span>.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-6 h-6 rounded-full bg-[#22c55e] text-black font-bold flex items-center justify-center text-xs shrink-0">3</div>
                    <div className="w-0.5 h-full bg-white/10 my-1" />
                  </div>
                  <div className="pb-2">
                    <p className="text-sm text-zinc-300 font-medium pt-0.5">Executar os giros e solicitar <strong className="text-[#CCFF00]">saque mínimo a partir de R$ 20,00</strong>.</p>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#22c55e] text-black font-bold flex items-center justify-center text-xs shrink-0">4</div>
                  <div>
                    <p className="text-sm text-zinc-300 font-medium pt-0.5">
                      Clique no <strong className="text-white">botão verde</strong> indicado para acessar os giros grátis! Leia atentamente a descrição da página, clique novamente no botão, que o redirecionará automaticamente para o link da roleta gratuita.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Aba Premium (Upsell Prévio) - Bento Style */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="p-5 rounded-3xl bg-amber-950/20 border border-amber-500/20 backdrop-blur-xl relative overflow-hidden group"
            >
               <div className="absolute -right-10 -top-10 w-32 h-32 bg-amber-500/10 blur-2xl rounded-full" />
               <div className="absolute inset-0 bg-gradient-to-br from-[#f59e0b]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

               <div className="relative z-10">
                 <div className="flex items-center justify-between mb-4 border-b border-amber-500/20 pb-3">
                   <div className="flex items-center gap-2">
                     <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                       <Crown className="w-4 h-4 text-amber-400" />
                     </div>
                     <h2 className="font-bold text-lg text-amber-500 flex items-center gap-1.5">
                       Roleta Premium <Lock className="w-3.5 h-3.5" />
                     </h2>
                   </div>
                   <span className="text-xs font-mono font-bold text-black bg-amber-500 px-2 py-1 rounded">VIP</span>
                 </div>
                 
                 <p className="text-xs text-zinc-400 leading-relaxed mb-5">
                   Uma versão avançada com ganhos exponenciais está disponível. <strong className="text-zinc-200">Atenção:</strong> Recomendamos o acesso <span className="underline decoration-amber-500">apenas após</span> provar o seu primeiro lucro na Roleta Gratuita.
                 </p>

                 <div className="space-y-4 pt-1">
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-6 h-6 rounded-full bg-amber-500 text-black font-bold flex items-center justify-center text-xs shrink-0">1</div>
                      <div className="w-0.5 h-full bg-white/10 my-1" />
                    </div>
                    <div className="pb-2">
                      <p className="text-sm text-zinc-300 font-medium pt-0.5">
                        Acesse a Roleta Gratuita e faça seu saque de no mínimo R$ 20 <span className="text-white italic">(Sem Depósito Obrigatório).</span>
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-6 h-6 rounded-full bg-amber-500 text-black font-bold flex items-center justify-center text-xs shrink-0">2</div>
                      <div className="w-0.5 h-full bg-white/10 my-1" />
                    </div>
                    <div className="pb-2">
                      <p className="text-sm text-zinc-300 font-medium pt-0.5">
                        Pegue o lucro e invista na <strong className="text-amber-400">Roleta Premium</strong> para concorrer a prêmios maiores com chances exponenciais.
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-amber-500 text-black font-bold flex items-center justify-center text-xs shrink-0">3</div>
                    <div>
                      <p className="text-sm text-zinc-300 font-medium pt-0.5">
                        Acesse o sistema exclusivo após confirmar a <span className="text-amber-400 font-bold border-b border-amber-400/30">pequena tarifa abaixo</span>.
                      </p>
                    </div>
                  </div>
                 </div>

               </div>
            </motion.div>
          </div>

          <div className="mt-6 flex flex-col items-center">
            {/* Master CTA Button */}
            <button 
               onClick={handleMainAction}
               className={cn(
                 "w-full h-16 rounded-2xl font-bold flex items-center justify-center text-lg tracking-wide transition-all border outline-none focus:ring-2 focus:ring-white/20 focus:ring-offset-2 focus:ring-offset-black",
                 clickedOnce 
                   ? "bg-zinc-800 hover:bg-zinc-700 text-white border-zinc-700 shadow-none" 
                   : "bg-gradient-to-r from-[#22c55e] to-[#16a34a] hover:from-[#16a34a] hover:to-[#15803d] text-white border-white/10 animate-[pulse_2s_cubic-bezier(0.4,0,0.6,1)_infinite] shadow-[0_0_30px_rgba(34,197,94,0.3)]"
               )}
            >
              {clickedOnce ? (
                <>ACESSAR ROLETA GRATUITA <ChevronRight className="w-5 h-5 ml-2 text-[#CCFF00]" /></>
              ) : (
                <>ATIVAR 100 GIROS GRÁTIS <Zap className="w-5 h-5 ml-2 fill-white" /></>
              )}
            </button>
            
            {/* Safety Note */}
            <div className="flex items-start gap-2 mt-4 px-2">
              <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              <p className="text-xs text-zinc-500 leading-tight">
                Não é necessário nenhum tipo de depósito para efetuar o saque do seu bônus na roleta gratuita.
              </p>
            </div>
          </div>

          {/* Checkout Component (Paywall) - Reveals on first click */}
          <AnimatePresence>
            {clickedOnce && (
              <motion.div
                ref={paywallRef}
                initial={{ opacity: 0, height: 0, y: 20 }}
                animate={{ opacity: 1, height: 'auto', y: 0 }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
                className="mt-8 space-y-4 overflow-hidden origin-top"
              >
                <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent my-6" />
                
                {/* Aba de Atenção */}
                <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-500/20 backdrop-blur-xl flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center shrink-0">
                    <Target className="w-4 h-4 text-cyan-400" />
                  </div>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    <strong className="text-cyan-400">Instrução Vital:</strong> Gere seu lucro inicial na Roleta Gratuita acima antes de desbloquear a versão Premium abaixo. Use o lucro para financiar o acesso.
                  </p>
                </div>

                {/* Área do QR Code */}
                <div className="p-6 rounded-3xl bg-zinc-900/50 border border-amber-500/30 backdrop-blur-xl space-y-6 shadow-[0_10px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.1)] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl rounded-full" />
                  
                  <div className="text-center space-y-1 relative z-10">
                    <h3 className="text-xl font-bold text-white flex items-center justify-center gap-2">
                      <Crown className="w-5 h-5 text-amber-500" /> Acesso Premium
                    </h3>
                    <p className="text-sm text-zinc-400">Taxa simbólica de manutenção</p>
                    <div className="text-3xl font-black text-amber-400 mt-2 tracking-tighter shadow-amber-500/20 drop-shadow-lg">
                      R$ 5,00
                    </div>
                  </div>

                  <div className="bg-white p-3 rounded-2xl aspect-square w-48 mx-auto flex items-center justify-center relative overflow-hidden shadow-inner z-10">
                    <img 
                      src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-42661417400052040000530398654045.005802BR5913Lucas Authier6009Sao Paulo62070503***63041234" 
                      alt="QR Code PIX R$ 5,00"
                      className="w-full h-full mix-blend-multiply opacity-90 relative z-10"
                    />
                    {/* Scanner animation line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-[#CCFF00] shadow-[0_0_10px_#CCFF00] animate-[scanner_3s_ease-in-out_infinite] z-20" />
                  </div>

                  <button 
                    onClick={copyPix}
                    className="w-full rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white h-12 relative overflow-hidden group flex items-center justify-center transition-all z-10"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500/0 via-amber-500/10 to-amber-500/0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {copied ? (
                      <span className="flex items-center text-emerald-400 font-bold relative z-10">
                        <CheckCircle2 className="w-5 h-5 mr-2" /> CÓDIGO COPIADO
                      </span>
                    ) : (
                      <span className="flex items-center font-medium relative z-10">
                        <Copy className="w-5 h-5 mr-3 text-zinc-400" /> COPIAR CÓDIGO PIX
                      </span>
                    )}
                  </button>
                </div>

                {/* Dica de Retenção Final */}
                <div className="pt-4 text-center">
                  <p className="text-xs text-zinc-500 px-4">
                    <span className="text-zinc-400 font-medium">Lembrete:</span> Salve este acesso (curta o conteúdo de origem) para retornar aqui quando estiver pronto para o Premium.
                  </p>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </main>
      </div>
      
      {/* Add custom scanner and shine animations directly in JSX */}
      <style>{`
        @keyframes scanner {
          0% { transform: translateY(-100%); }
          50% { transform: translateY(200px); }
          100% { transform: translateY(-100%); }
        }
        @keyframes shine {
          0% { background-position: -150% center; }
          100% { background-position: 250% center; }
        }
      `}</style>
    </div>
  );
}

