
import React from 'react';
import { InvitationData, AICardContent, InvitationTheme } from '../types';

interface InvitationCardProps {
  data: InvitationData;
  aiContent: AICardContent | null;
  isLoading: boolean;
}

const DecorationIcon = () => (
  <svg className="w-16 h-16 opacity-30 absolute -top-2 -left-2 rotate-45" viewBox="0 0 100 100" fill="currentColor">
    <path d="M50 0C50 25 75 50 100 50C75 50 50 75 50 100C50 75 25 50 0 50C25 50 50 25 50 0Z" />
  </svg>
);

const InvitationCard: React.FC<InvitationCardProps> = ({ data, aiContent, isLoading }) => {
  const getThemeStyles = (theme: InvitationTheme) => {
    switch (theme) {
      case InvitationTheme.GOLDEN:
        return {
          container: "from-amber-200 via-yellow-400 to-amber-600 text-amber-950 border-amber-400",
          accent: "text-amber-800",
          box: "bg-white/40 border-amber-500/30",
          slogan: "text-amber-900"
        };
      case InvitationTheme.NEON:
        return {
          container: "from-purple-900 via-fuchsia-800 to-blue-900 text-white border-fuchsia-500",
          accent: "text-fuchsia-300",
          box: "bg-black/40 border-fuchsia-500/30",
          slogan: "text-blue-300"
        };
      case InvitationTheme.COZY:
        return {
          container: "from-rose-100 via-orange-100 to-rose-200 text-rose-950 border-rose-300",
          accent: "text-rose-700",
          box: "bg-white/60 border-rose-400/30",
          slogan: "text-orange-800"
        };
      case InvitationTheme.MODERN:
        return {
          container: "from-slate-900 via-gray-800 to-slate-950 text-white border-slate-700",
          accent: "text-slate-400",
          box: "bg-white/10 border-slate-600/30",
          slogan: "text-amber-400"
        };
      default: // CLASSIC (Red)
        return {
          container: "from-red-600 via-red-700 to-red-900 text-amber-50 border-amber-500/50",
          accent: "text-amber-300",
          box: "bg-black/20 border-amber-500/20",
          slogan: "text-amber-400"
        };
    }
  };

  const styles = getThemeStyles(data.theme);

  return (
    <div 
      id="invitation-card"
      className={`invitation-card-container relative w-full max-w-md mx-auto aspect-[3/4.2] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-[6px] ${styles.container} transition-all duration-700 animate-float`}
    >
      {/* Background Layer */}
      <div className={`absolute inset-0 bg-gradient-to-br opacity-95 ${styles.container.split(' ').filter(s => s.startsWith('from') || s.startsWith('via') || s.startsWith('to')).join(' ')}`} />
      
      {data.imageUrl && (
        <img 
          src={data.imageUrl} 
          alt="Background" 
          crossOrigin="anonymous"
          className="absolute inset-0 w-full h-full object-cover mix-blend-soft-light opacity-50"
        />
      )}

      {/* Decorative SVG Overlays */}
      <DecorationIcon />
      <div className="absolute top-0 right-0 rotate-90 scale-x-[-1]"><DecorationIcon /></div>
      <div className="absolute bottom-0 left-0 -rotate-90 scale-x-[-1]"><DecorationIcon /></div>
      <div className="absolute bottom-0 right-0 rotate-180"><DecorationIcon /></div>

      {/* Content Container */}
      <div className="relative h-full flex flex-col items-center justify-between p-7 text-center">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-full space-y-6">
            <div className="relative">
                <div className="w-16 h-16 border-4 border-amber-400/20 border-t-amber-400 rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <span className="text-xs font-bold animate-pulse">2025</span>
                </div>
            </div>
            <p className="font-serif italic text-lg animate-pulse">Đang dệt nên lời mời...</p>
          </div>
        ) : (
          <>
            {/* Header Section */}
            <div className="space-y-2 mt-4">
              <span className={`text-[10px] uppercase tracking-[0.3em] font-bold ${styles.accent}`}>Trân trọng kính mời</span>
              <h2 className="text-4xl font-cursive drop-shadow-md leading-tight">
                {aiContent?.headline || data.title || "Tiệc Tất Niên 2025"}
              </h2>
              <div className="flex items-center justify-center space-x-2">
                <div className="h-px w-8 bg-current opacity-30" />
                <span className="text-xs italic font-serif opacity-70">Cùng khép lại năm cũ 2024</span>
                <div className="h-px w-8 bg-current opacity-30" />
              </div>
            </div>

            {/* Main Content Box */}
            <div className="w-full space-y-5">
              <div className="flex flex-col items-center">
                <p className={`text-xs uppercase tracking-widest opacity-60 mb-1`}>Dành cho khách mời</p>
                <p className="text-2xl font-serif font-bold italic tracking-wide border-b-2 border-current/20 pb-1 min-w-[120px]">
                  {data.guestName || "Quý Khách"}
                </p>
              </div>

              {/* Info Grid with Glassmorphism */}
              <div className={`rounded-xl p-5 border backdrop-blur-md shadow-lg ${styles.box}`}>
                <div className="grid grid-cols-2 gap-y-4 text-left">
                  <div className="space-y-0.5">
                    <span className={`text-[10px] uppercase font-bold tracking-tighter ${styles.accent}`}>Ngày tháng</span>
                    <p className="font-bold text-base leading-none">{data.date || "28/12/2025"}</p>
                  </div>
                  <div className="space-y-0.5">
                    <span className={`text-[10px] uppercase font-bold tracking-tighter ${styles.accent}`}>Thời gian</span>
                    <p className="font-bold text-base leading-none">{data.time || "18:00"}</p>
                  </div>
                  <div className="col-span-2 space-y-0.5 pt-2 border-t border-current/10">
                    <span className={`text-[10px] uppercase font-bold tracking-tighter ${styles.accent}`}>Địa điểm</span>
                    <p className="font-medium text-sm leading-snug line-clamp-2">{data.location || "Địa điểm tổ chức tiệc"}</p>
                  </div>
                </div>
              </div>

              {/* AI Generated Body */}
              <div className="px-2 space-y-3">
                <p className="text-[13px] italic leading-relaxed font-medium opacity-90 line-clamp-3">
                  {aiContent?.body || "Chúng tôi mong được đón tiếp bạn để cùng sẻ chia những thành tựu của năm qua và chào đón hành trình mới rực rỡ."}
                </p>
                <p className={`text-xl font-cursive ${styles.slogan} drop-shadow-sm`}>
                  {aiContent?.slogan || "#TatNien2025 #SumVay"}
                </p>
              </div>

              {/* User Description (Notes) Section */}
              {data.description && (
                <div className="pt-2 border-t border-current/10 mt-2">
                    <div className="flex items-center justify-center space-x-2 mb-1">
                        <span className={`text-[9px] font-bold uppercase tracking-widest ${styles.accent}`}>Ghi chú sự kiện</span>
                    </div>
                    <p className="text-[11px] font-medium opacity-75 max-w-[200px] mx-auto line-clamp-2 leading-tight">
                        {data.description}
                    </p>
                </div>
              )}
            </div>

            {/* Footer Section */}
            <div className="pb-4 w-full flex flex-col items-center">
              <div className="w-12 h-px bg-current opacity-20 mb-3" />
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold mb-1 opacity-60">Trân trọng</p>
              <p className="text-xl font-serif italic font-bold">{data.host || "Ban Tổ Chức"}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default InvitationCard;
