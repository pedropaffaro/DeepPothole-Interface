import React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
}

const GlassCard = ({ children, className = "" }: GlassCardProps) => {
  return (
    <div
      className={`
      relative overflow-hidden w-full h-full
      rounded-[10px] /* Cantos um pouco mais suaves ficam mais elegantes */
      border-[10px] border-white/10 /* Borda grossa, mas sutilmente transparente para não brigar com o fundo */
      
      /* O SEGREDO DO VIDRO: Gradiente super leve para simular o reflexo da luz */
      bg-gradient-to-br from-white/10 to-transparent
      backdrop-blur-xl /* 'xl' é o ponto ideal. '3xl' deixa o fundo irreconhecível */
      
      /* Sombra externa para destacar do fundo + Brilho interno sutil no topo para simular o corte do vidro */
      shadow-[0_15px_35px_rgba(0,0,0,0.3),inset_0px_10px_2px_rgba(255,255,255,0.3)]
      
      ${className}
    `}
    >
      <div className="w-full h-full p-0 rounded-[5px] flex items-center justify-center">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;
