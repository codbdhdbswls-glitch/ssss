import { useState } from 'react';
import { Lock, Unlock, ChevronLeft } from 'lucide-react';

const diaryEntries = [
  {
    id: 1,
    title: '완벽한 호선의 미소',
    date: '202X. 07. 21.',
    content: [
      '망막을 태울 듯 쏟아지는 백색 핀 조명과 발밑에 드리운 짙고 깊은 절망의 그림자. 중력을 거스르며 180도로 찢어지는 다리는 완벽한 각도를 가리키는 시곗바늘 같고, 당겨진 목덜미의 근육은 당장이라도 끊어질 듯한 악기의 현처럼 위태롭다.',
      '텅 빈 연습실 바닥을 신경질적으로 갉아먹는 토슈즈 마찰음. 턱끝까지 차오른 숨을 심해로 가라앉히듯 억누른다. 쏟아지는 박수는 고막을 찢는 이명이 되고, 나를 조종하는 실이 당겨질 때마다 척추를 타고 흐르는 삐걱거리는 환청에 집중한다.',
      '차가운 무용실 바닥에 내려앉은 메마른 먼지 냄새. 숨통을 틀어막을 듯 끈적하고 인위적인 해바라기 꽃다발의 향기. 살갗을 파고든 식은땀과 뒤섞인 텁텁한 송진 가루 냄새는 부서진 야망의 잔해 같다. 발가락의 둔탁한 통증은 뼈마디를 꿰뚫은 낚싯줄의 감각으로 치환한다.',
      '또다시 누군가 내 척추에 매달린 실을 무자비하게 낚아챘다. 거울 속의 정교하게 조립된 관절이 기계적으로 미소 짓는다. 이 완벽한 호선의 미소마저도 철저히 계산된 근육의 수축일 뿐이다.'
    ]
  },
  {
    id: 2,
    title: '거울 앞의 이방인',
    date: '202X. 06. 15.',
    content: [
      '거울 속에 비친 내 모습이 낯설다. 발끝에서부터 전해지는 통증은 이제 일상이 되었지만, 이 고통이 정말 내가 원해서 견디는 것인지 헷갈리기 시작했다.',
      '엄마의 기대, 선생님의 칭찬... 그 모든 것들이 나를 옭아매는 보이지 않는 실처럼 느껴진다.',
      '언제쯤이면 이 무대에서 온전히 내 의지로 춤을 출 수 있을까. 아니, 그런 날이 오기는 할까.'
    ]
  },
  {
    id: 3,
    title: '해바라기와 그림자',
    date: '202X. 05. 02.',
    content: [
      '오늘도 연습실 구석에 해바라기가 놓여 있었다. 태양만을 바라보는 해바라기. 나도 누군가의 태양을 향해 맹목적으로 고개를 꺾고 있는 건 아닐까.',
      '조명이 밝을수록 내 뒤에 드리워지는 그림자는 더욱 짙고 길어진다. 숨이 막힌다.',
      '가끔은 모든 조명이 꺼진 캄캄한 무대 위에 혼자 서 있고 싶다. 아무도 나를 보지 못하는 곳에서.'
    ]
  }
];

export default function DiaryApp() {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);
  const [selectedEntryId, setSelectedEntryId] = useState<number | null>(null);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '0721') {
      setIsUnlocked(true);
      setError(false);
    } else {
      setError(true);
      setPassword('');
    }
  };

  if (!isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-slate-100">
        <div className="bg-white p-8 rounded-lg shadow-sm border border-slate-200 w-80 text-center">
          <div className="mx-auto w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mb-4">
            <Lock size={24} className="text-slate-500" />
          </div>
          <h2 className="text-lg font-medium text-slate-700 mb-2">비밀번호 입력</h2>
          <p className="text-xs text-slate-500 mb-6">일기장을 열려면 비밀번호를 입력하세요.<br/>(힌트: 생일 4자리)</p>
          <form onSubmit={handleUnlock}>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`w-full px-4 py-2 text-center border rounded mb-4 outline-none focus:ring-2 focus:ring-slate-200 transition-all tracking-widest ${error ? 'border-red-400 bg-red-50' : 'border-slate-300'}`}
              placeholder="****"
              maxLength={4}
            />
            {error && <p className="text-xs text-red-500 mb-4">비밀번호가 일치하지 않습니다.</p>}
            <button type="submit" className="w-full bg-slate-800 text-white py-2 rounded hover:bg-slate-700 transition-colors text-sm">
              확인
            </button>
          </form>
        </div>
      </div>
    );
  }

  const selectedEntry = diaryEntries.find(entry => entry.id === selectedEntryId);

  return (
    <div className="p-8 font-serif text-slate-800 leading-loose max-w-2xl mx-auto bg-[#faf9f6] min-h-full">
      <div className="flex justify-between items-center mb-10 border-b border-slate-200 pb-2">
        <div className="flex items-center gap-4">
          {selectedEntryId ? (
            <button onClick={() => setSelectedEntryId(null)} className="text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-1" title="목록으로">
              <ChevronLeft size={18} />
              <span className="text-sm">목록</span>
            </button>
          ) : (
            <button onClick={() => setIsUnlocked(false)} className="text-slate-400 hover:text-slate-600 transition-colors" title="잠그기">
              <Unlock size={16} />
            </button>
          )}
        </div>
        <div className="text-sm text-slate-400 tracking-widest">
          {selectedEntry ? selectedEntry.date : '나의 일기장'}
        </div>
      </div>
      
      {selectedEntry ? (
        <div className="space-y-6 text-[15px] text-slate-700 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <h2 className="text-xl font-bold text-slate-800 mb-6 text-center">{selectedEntry.title}</h2>
          {selectedEntry.content.map((paragraph, index) => (
            <p key={index} className="indent-4">
              {paragraph}
            </p>
          ))}
        </div>
      ) : (
        <div className="space-y-4 animate-in fade-in duration-500">
          {diaryEntries.map(entry => (
            <button 
              key={entry.id}
              onClick={() => setSelectedEntryId(entry.id)}
              className="w-full text-left p-4 bg-white border border-slate-200 rounded-lg shadow-sm hover:shadow-md hover:border-slate-300 transition-all group flex justify-between items-center"
            >
              <span className="font-medium text-slate-700 group-hover:text-slate-900">{entry.title}</span>
              <span className="text-sm text-slate-400">{entry.date}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
