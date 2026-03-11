import { useState, useEffect } from 'react';
import { FileText, Book, MessageSquare, Image as ImageIcon, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Loading from './Loading';
import Window from './Window';
import { useDesktop, AppType } from '../context/DesktopContext';
import ProfileApp from '../apps/ProfileApp';
import DiaryApp from '../apps/DiaryApp';
import ChatApp from '../apps/ChatApp';
import GalleryApp from '../apps/GalleryApp';
import BrowserApp from '../apps/BrowserApp';

export default function Desktop() {
  const [isLoading, setIsLoading] = useState(true);
  const [showFortune, setShowFortune] = useState(false);
  const [fortuneText, setFortuneText] = useState('');
  const [clickCount, setClickCount] = useState(0);
  const [lastClickTime, setLastClickTime] = useState(0);
  const [isShaking, setIsShaking] = useState(false);
  const [petals, setPetals] = useState<{ id: number; x: number; y: number; rotation: number }[]>([]);
  const [isImmortal, setIsImmortal] = useState(false);
  const [replyText, setReplyText] = useState('');
  const { windows, openWindow } = useDesktop();

  const MAX_CLICKS = 5;

  const fortunes = [
    "오늘은 평소보다 발걸음이 가벼울지도 모릅니다. 하지만 발끝의 통증은 여전하겠죠.",
    "누군가의 기대에 부응하기 좋은 날입니다. 당신의 마음이 닳아가는 것만 빼면요.",
    "해바라기가 태양을 향하듯, 맹목적으로 무언가를 좇게 될 하루입니다.",
    "완벽한 턴을 돌 수 있을 것 같은 예감이 듭니다. 어지러움을 견딜 수 있다면요.",
    "거울 속의 당신이 오늘은 조금 낯설게 느껴질지도 모릅니다.",
    "조용한 산책이 행운을 가져다줄 것입니다. 아무도 당신을 쳐다보지 않는 곳으로 가세요.",
    "오늘은 칭찬을 듣게 될 것입니다. 그 칭찬이 목을 조르는 밧줄처럼 느껴지지 않기를 바랍니다.",
    "익숙한 음악이 평소와 다르게 들리는 날입니다. 박자를 놓치지 않게 조심하세요.",
    "햇빛이 잘 드는 창가에 앉아보세요. 아주 잠깐은 숨을 쉴 수 있을 겁니다.",
    "당신을 조종하는 실이 오늘은 조금 느슨해질지도 모릅니다.",
    "토슈즈의 끈이 자꾸 풀리는 날입니다. 넘어지지 않게 발목을 단단히 조이세요.",
    "오늘은 실수해도 괜찮습니다. 아무도 눈치채지 못할 만큼 완벽하게 포장할 테니까요."
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (showFortune && clickCount < MAX_CLICKS) {
      const timer = setTimeout(() => setShowFortune(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [showFortune, fortuneText, clickCount]);

  const handleSunflowerClick = () => {
    if (isImmortal) {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 300);
      const random = fortunes[Math.floor(Math.random() * fortunes.length)];
      setFortuneText(random);
      setShowFortune(true);
      return;
    }

    if (clickCount >= MAX_CLICKS) {
      setFortuneText("너가 나를 죽였어. 소중히 아껴줘.");
      setShowFortune(true);
      return;
    }

    const now = Date.now();
    const isRapid = now - lastClickTime < 800; // 800ms 이내 클릭시 빠른 클릭으로 간주
    setLastClickTime(now);

    const newClickCount = isRapid ? clickCount + 1 : 1;
    setClickCount(newClickCount);

    setIsShaking(true);
    setTimeout(() => setIsShaking(false), 300);

    if (isRapid) {
      // 빠른 클릭일 때만 꽃잎이 떨어짐
      const newPetal = {
        id: Date.now(),
        x: Math.random() * 40 - 20, // Random horizontal offset
        y: 0,
        rotation: Math.random() * 360
      };
      setPetals(prev => [...prev, newPetal]);
    }

    if (newClickCount >= MAX_CLICKS) {
      setFortuneText("너가 나를 죽였어. 소중히 아껴줘.");
      setShowFortune(true);
    } else {
      const random = fortunes[Math.floor(Math.random() * fortunes.length)];
      setFortuneText(random);
      setShowFortune(true);
    }
  };

  const handleReplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedReply = replyText.trim();
    if (trimmedReply === '미안해, 해원아' || trimmedReply === '아껴줄게, 해원아') {
      setIsImmortal(true);
      setClickCount(0);
      setReplyText('');
      setFortuneText('앞으로는 소중히 아껴줘.');
      setTimeout(() => setShowFortune(false), 3000);
    }
  };

  if (isLoading) return <Loading />;

  const apps = [
    { type: 'profile' as AppType, title: '자기소개서.hwp', icon: <FileText size={36} className="text-white" />, label: '자기소개서' },
    { type: 'diary' as AppType, title: 'Diary.hwp', icon: <Book size={36} className="text-amber-100" />, label: '일기장' },
    { type: 'gallery' as AppType, title: '사진첩', icon: <ImageIcon size={36} className="text-emerald-200" />, label: '갤러리' },
    { type: 'chat' as AppType, title: 'Messenger', icon: <MessageSquare size={36} className="text-blue-200" />, label: '메신저' },
    { type: 'browser' as AppType, title: 'Internet', icon: <Globe size={36} className="text-blue-400" />, label: '인터넷' },
  ];

  return (
    <div className="h-screen w-screen overflow-hidden relative flex flex-col bg-slate-900"
         style={{
           backgroundImage: 'url("https://i.postimg.cc/s213XM2v/20260311_142513_035_0000020.png")',
           backgroundSize: 'cover',
           backgroundPosition: 'center'
         }}>
      {/* Desktop Icons */}
      <div className="flex-1 p-8 flex flex-col gap-8 items-start">
        {apps.map(app => (
          <button
            key={app.type}
            onClick={() => openWindow(app.type, app.title)}
            className="flex flex-col items-center gap-3 w-24 p-2 rounded-lg hover:bg-white/10 transition-colors group"
          >
            <div className="drop-shadow-lg group-hover:scale-105 transition-transform">
              {app.icon}
            </div>
            <span className="text-white text-xs font-medium drop-shadow-md tracking-wide">
              {app.label}
            </span>
          </button>
        ))}
      </div>
      
      {/* Windows */}
      {windows.map(window => (
        <Window key={window.id} window={window}>
          {window.type === 'profile' && <ProfileApp />}
          {window.type === 'diary' && <DiaryApp />}
          {window.type === 'gallery' && <GalleryApp />}
          {window.type === 'chat' && <ChatApp />}
          {window.type === 'browser' && <BrowserApp />}
        </Window>
      ))}

      {/* Taskbar */}
      <div className="h-12 bg-slate-900/90 backdrop-blur-md border-t border-white/10 flex items-center px-4 gap-2 z-50">
        <div className="relative flex items-center">
          <motion.button 
            onClick={handleSunflowerClick}
            animate={isShaking ? { x: [-2, 2, -2, 2, 0], rotate: [-5, 5, -5, 5, 0] } : {}}
            transition={{ duration: 0.3 }}
            className={`text-white/90 text-xl mr-4 drop-shadow-[0_0_8px_rgba(250,204,21,0.4)] transition-transform cursor-pointer outline-none ${clickCount >= MAX_CLICKS && !isImmortal ? 'opacity-50 grayscale' : 'hover:scale-110'}`}
          >
            {clickCount >= MAX_CLICKS && !isImmortal ? '🥀' : '🌻'}
          </motion.button>
          
          {/* Falling Petals */}
          <AnimatePresence>
            {petals.map(petal => (
              <motion.div
                key={petal.id}
                initial={{ opacity: 1, y: -20, x: petal.x, rotate: petal.rotation }}
                animate={{ opacity: 0, y: -100, x: petal.x + (Math.random() * 20 - 10), rotate: petal.rotation + 180 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="absolute left-2 bottom-8 text-yellow-400 text-xs pointer-events-none"
                onAnimationComplete={() => setPetals(prev => prev.filter(p => p.id !== petal.id))}
              >
                🍃
              </motion.div>
            ))}
          </AnimatePresence>
          
          <AnimatePresence>
            {showFortune && (
              <motion.div 
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                className={`absolute bottom-12 left-0 w-64 bg-slate-800/95 backdrop-blur-sm border p-3 rounded-lg shadow-xl z-50 ${clickCount >= MAX_CLICKS && !isImmortal ? 'border-red-900/50' : 'border-slate-600'}`}
              >
                <div className={`text-[13px] leading-relaxed font-serif ${clickCount >= MAX_CLICKS && !isImmortal ? 'text-red-400 font-bold' : 'text-slate-200'}`}>
                  {fortuneText}
                </div>
                
                {clickCount >= MAX_CLICKS && !isImmortal && (
                  <form onSubmit={handleReplySubmit} className="mt-3">
                    <input
                      type="text"
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="답변을 입력하세요..."
                      className="w-full bg-slate-900/50 border border-red-900/50 rounded px-2 py-1.5 text-xs text-slate-200 outline-none focus:border-red-500/50 transition-colors"
                    />
                  </form>
                )}

                <div className={`absolute -bottom-1.5 left-3 w-3 h-3 bg-slate-800/95 border-b border-r transform rotate-45 ${clickCount >= MAX_CLICKS && !isImmortal ? 'border-red-900/50' : 'border-slate-600'}`}></div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {windows.map(window => (
          <button
            key={window.id}
            onClick={() => openWindow(window.type, window.title)}
            className={`px-4 py-1.5 rounded text-xs font-medium transition-colors max-w-[150px] truncate ${
              !window.isMinimized 
                ? 'bg-white/20 text-white shadow-inner border border-white/10' 
                : 'bg-transparent text-white/70 hover:bg-white/10 border border-transparent'
            }`}
          >
            {window.title}
          </button>
        ))}
        <div className="ml-auto text-white/70 text-xs font-mono tracking-wider">
          {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </div>
      </div>
    </div>
  );
}
