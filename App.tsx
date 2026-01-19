
import React, { useEffect, useState } from 'react';
import MetronomeUI from './components/MetronomeUI';
import DroneUI from './components/DroneUI';
import { Music2, Download } from 'lucide-react';

const App: React.FC = () => {
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  useEffect(() => {
    const setHeight = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };
    window.addEventListener('resize', setHeight);
    setHeight();

    // 监听安卓系统发出的 PWA 安装引导信号
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('resize', setHeight);
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    if (outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  return (
    <div 
      className="min-h-screen bg-slate-950 flex flex-col items-center justify-start py-8 px-4 sm:p-8 overflow-y-auto"
      style={{ minHeight: 'calc(var(--vh, 1vh) * 100)' }}
    >
      {/* 背景装饰 */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20 z-0">
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-amber-500 rounded-full blur-[160px]" />
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-rose-500 rounded-full blur-[160px]" />
      </div>

      {/* 主界面 */}
      <main className="relative z-10 w-full max-w-lg">
        <header className="flex flex-col items-center mb-8 text-center">
          <div className="bg-amber-400/10 p-4 rounded-full mb-4 ring-1 ring-amber-400/20">
            <Music2 className="text-amber-400" size={40} />
          </div>
          <h1 className="text-4xl font-serif font-bold text-white tracking-tight">Virtuoso</h1>
          <p className="text-slate-400 text-sm mt-1">专业小提琴练习工具箱</p>
          
          {/* 安卓安装引导按钮 */}
          {installPrompt && (
            <button 
              onClick={handleInstallClick}
              className="mt-6 flex items-center gap-2 bg-amber-400 text-slate-900 px-6 py-3 rounded-full text-sm font-bold shadow-xl shadow-amber-500/20 hover:bg-amber-300 transition-all animate-bounce"
            >
              <Download size={18} />
              安装离线 App 到安卓手机
            </button>
          )}
        </header>

        <MetronomeUI />
        
        <DroneUI />

        <footer className="mt-12 mb-8 text-center">
          <p className="text-slate-600 text-sm flex items-center justify-center gap-2">
            精准节拍 · 完美音准 · 离线使用
          </p>
          {!installPrompt && (
            <div className="mt-4 text-[10px] text-slate-700 uppercase tracking-widest">
              如果您正在使用 Chrome 访问，可点击菜单选择“安装应用”
            </div>
          )}
        </footer>
      </main>
    </div>
  );
};

export default App;
