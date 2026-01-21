
import React, { useState, useCallback } from 'react';
import { InvitationData, InvitationTheme, AICardContent } from './types';
import { generateCardContent, generateBackground } from './services/geminiService';
import InvitationCard from './components/InvitationCard';

// Khai báo global cho html2canvas vì được tải từ CDN
declare const html2canvas: any;

const App: React.FC = () => {
  const [invitationData, setInvitationData] = useState<InvitationData>({
    title: 'Tiệc Tất Niên 2025',
    host: '',
    guestName: '',
    date: '',
    time: '',
    location: '',
    description: '',
    theme: InvitationTheme.CLASSIC,
    imageUrl: ''
  });

  const [aiContent, setAiContent] = useState<AICardContent | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setInvitationData(prev => ({ ...prev, [name]: value }));
  };

  const handleCreate = async () => {
    if (!invitationData.host || !invitationData.date) {
      alert("Vui lòng nhập tên người tổ chức và ngày tiệc!");
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const [content, image] = await Promise.all([
        generateCardContent(invitationData),
        generateBackground(invitationData.theme, invitationData.description)
      ]);
      setAiContent(content);
      setInvitationData(prev => ({ ...prev, imageUrl: image }));
    } catch (err: any) {
      console.error(err);
      setError("Có lỗi xảy ra khi tạo thiệp. Vui lòng thử lại.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadImage = useCallback(async () => {
    const cardElement = document.getElementById('invitation-card');
    if (!cardElement) return;

    if (!invitationData.imageUrl) {
      alert("Vui lòng nhấn 'Tạo Thiệp' trước khi tải về.");
      return;
    }

    setIsExporting(true);
    try {
      // Đợi một chút để ảnh background thực sự render xong (nếu cần)
      const canvas = await html2canvas(cardElement, {
        scale: 2, // Tăng chất lượng ảnh
        useCORS: true,
        allowTaint: true,
        backgroundColor: null
      });

      const image = canvas.toDataURL("image/png");
      const link = document.createElement('a');
      link.href = image;
      link.download = `Thiep-2025-${invitationData.guestName || 'Moi'}.png`;
      link.click();
    } catch (err) {
      console.error("Lỗi khi tải ảnh:", err);
      alert("Không thể chụp ảnh thiệp. Hãy thử dùng nút 'Xuất File In'.");
    } finally {
      setIsExporting(false);
    }
  }, [invitationData.imageUrl, invitationData.guestName]);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#020617] text-slate-100 selection:bg-amber-500 selection:text-white">
      {/* Sidebar: Control Panel */}
      <aside className="w-full md:w-1/3 lg:w-1/4 p-8 bg-slate-900/80 backdrop-blur-2xl border-r border-slate-800/50 overflow-y-auto">
        <div className="mb-10">
          <div className="flex items-center space-x-2 mb-2">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center font-bold text-slate-900">25</div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-amber-200 to-yellow-600 bg-clip-text text-transparent">
              Lunar E-Card
            </h1>
          </div>
          <p className="text-slate-500 text-xs font-medium tracking-tight">Studio thiết kế thiệp thông minh</p>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center">
              <span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>
              Chủ đề thiết kế
            </label>
            <select 
              name="theme"
              value={invitationData.theme}
              onChange={handleInputChange}
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-sm focus:ring-2 focus:ring-amber-500/50 outline-none transition-all cursor-pointer"
            >
              {Object.values(InvitationTheme).map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center">
                <span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>
                Người tổ chức
            </label>
            <input 
              name="host"
              type="text" 
              placeholder="Tên cá nhân hoặc tổ chức..." 
              value={invitationData.host}
              onChange={handleInputChange}
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-sm focus:ring-2 focus:ring-amber-500/50 outline-none transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center">
                <span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>
                Khách mời
            </label>
            <input 
              name="guestName"
              type="text" 
              placeholder="Anh/Chị/Gia đình..." 
              value={invitationData.guestName}
              onChange={handleInputChange}
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-sm focus:ring-2 focus:ring-amber-500/50 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center">
                <span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>
                Ngày tiệc
              </label>
              <input 
                name="date"
                type="date" 
                value={invitationData.date}
                onChange={handleInputChange}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-sm focus:ring-2 focus:ring-amber-500/50 outline-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center">
                <span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>
                Giờ
              </label>
              <input 
                name="time"
                type="time" 
                value={invitationData.time}
                onChange={handleInputChange}
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-sm focus:ring-2 focus:ring-amber-500/50 outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center">
                <span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>
                Địa điểm
            </label>
            <input 
              name="location"
              type="text" 
              placeholder="Khách sạn, Nhà hàng..." 
              value={invitationData.location}
              onChange={handleInputChange}
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-sm focus:ring-2 focus:ring-amber-500/50 outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-slate-500 flex items-center">
                <span className="w-1 h-1 bg-amber-500 rounded-full mr-2"></span>
                Mô tả & Dresscode
            </label>
            <textarea 
              name="description"
              rows={3}
              placeholder="Dresscode: Trắng/Đỏ, Tiệc nướng..." 
              value={invitationData.description}
              onChange={handleInputChange}
              className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl p-3 text-sm focus:ring-2 focus:ring-amber-500/50 outline-none resize-none"
            />
          </div>

          <button 
            onClick={handleCreate}
            disabled={isGenerating}
            className="w-full group relative bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold py-4 rounded-2xl shadow-[0_0_30px_-5px_rgba(245,158,11,0.4)] transition-all transform active:scale-95 disabled:opacity-50 flex items-center justify-center space-x-2 overflow-hidden"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
                <span className="relative z-10">ĐANG TẠO THIỆP...</span>
              </>
            ) : (
              <span className="relative z-10">BẮT ĐẦU THIẾT KẾ</span>
            )}
          </button>

          {error && <p className="text-red-400 text-[10px] font-bold text-center bg-red-400/10 p-2 rounded-lg">{error}</p>}
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/50">
          <p className="text-[10px] text-slate-600 text-center uppercase tracking-widest">
            Tết Ất Tỵ 2025 &bull; AI Powered
          </p>
        </div>
      </aside>

      {/* Main Preview Area */}
      <main className="flex-1 p-4 md:p-12 flex flex-col items-center justify-center relative bg-pattern">
        <div className="preview-header w-full flex flex-col sm:flex-row justify-between items-center mb-8 max-w-md px-2 gap-4">
          <div className="space-y-1 text-center sm:text-left">
             <h3 className="text-xl font-serif font-bold italic">Bản xem trước thiệp</h3>
             <div className="w-12 h-0.5 bg-amber-500 rounded-full mx-auto sm:mx-0"></div>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={handleDownloadImage}
              disabled={isExporting || !invitationData.imageUrl}
              className="bg-amber-500 hover:bg-amber-400 text-slate-900 px-5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all shadow-[0_5px_15px_rgba(245,158,11,0.3)] disabled:opacity-50 disabled:cursor-not-allowed group"
              title="Lưu thiệp dưới dạng ảnh PNG"
            >
              {isExporting ? (
                <div className="w-4 h-4 border-2 border-slate-900 border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4 group-hover:scale-125 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
              )}
              <span>TẢI ẢNH THIỆP</span>
            </button>
            <button 
              onClick={handlePrint}
              disabled={!invitationData.imageUrl}
              className="bg-white/5 hover:bg-white/10 text-slate-300 px-5 py-2.5 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all border border-white/10 disabled:opacity-50"
              title="Xuất file PDF hoặc in"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"></path></svg>
              <span>XUẤT PDF</span>
            </button>
          </div>
        </div>

        <InvitationCard 
          data={invitationData} 
          aiContent={aiContent}
          isLoading={isGenerating} 
        />

        <div className="mt-12 max-w-sm text-center opacity-40 print:hidden hidden md:block">
          <p className="text-[11px] leading-relaxed">
            * Nhấn <b>"TẢI ẢNH THIỆP"</b> để lưu bản thiệp hoàn chỉnh với tất cả nội dung. 
            <br/>Gửi file này qua Zalo/Facebook để mời bạn bè một cách chuyên nghiệp.
          </p>
        </div>
      </main>

      {/* Mobile Floating Action Button */}
      <div className="md:hidden fixed bottom-6 right-6 z-50">
        <button 
          onClick={handleCreate}
          disabled={isGenerating}
          className="bg-amber-500 text-slate-900 p-5 rounded-full shadow-[0_10px_30px_rgba(245,158,11,0.5)] flex items-center justify-center active:scale-90 transition-transform"
        >
          {isGenerating ? (
            <div className="w-7 h-7 border-4 border-slate-900 border-t-transparent rounded-full animate-spin" />
          ) : (
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default App;
