import { useState, useEffect } from 'react';
import { Search, LogOut, Clock, Globe, User, AlertCircle, ArrowLeft } from 'lucide-react';

const HAEWON_HISTORY = [
  "수면제 처방전 없이 구하는 법",
  "발목 인대 파열 증상",
  "해바라기 꽃말",
  "무용과 입시 실패",
  "우울증 극복",
  "토슈즈 피 안 나게 하는 법"
];

type SearchResult = { title: string; url: string; desc: string; content?: string };

const SEARCH_DB: Record<string, SearchResult[]> = {
  "대한예술여자고등학교": [
    { 
      title: "대한예술여자고등학교 - 학교 정보", 
      url: "https://wiki.example.com/wiki/대한예술여자고등학교", 
      desc: "대한예술여자고등학교의 상징, 교훈, 교복 등에 대한 상세 정보입니다.",
      content: `[ 대한예술여자고등학교 ]\n\n■ 학교 상징\n- 교목: 목련\n- 교화: 진달래\n- 교훈: 자랑스럽고 빛나는 사람을 목표로 나아가자\n\n■ 교복 규정 안내\n- 봄, 가을, 겨울 교복 (춘추복 및 동복): 아이보리색 자켓, 연보라색 넥타이, 하얀 와이셔츠, 남색 스커트\n- 여름 교복 (하복): 하얀 반팔 와이셔츠, 연보라색 리본 넥타이, 남색 스커트`
    },
    { 
      title: "대한예고 교복 어떤가요? - 예고 입시 커뮤니티", 
      url: "https://forum.example.com/topic/daehan-arts-uniform", 
      desc: "올해 대한예고 입시 준비중인데 교복 예쁜가요? 궁금합니다.",
      content: `질문: 올해 대한예고 입시 준비중인데 교복 예쁜가요? 궁금합니다.\n\n답변:\n대한예고 교복 진짜 예뻐요! 동복은 아이보리 자켓에 연보라 넥타이고, 하복은 연보라 리본이에요. 남색 치마랑 찰떡입니다. 다들 교훈처럼 '자랑스럽고 빛나는 사람' 되자구요~ 화이팅!`
    }
  ],
  "수면제 처방전 없이 구하는 법": [
    { 
      title: "수면제 처방 기준 및 주의사항", 
      url: "https://health.example.com/sleep", 
      desc: "수면제는 반드시 의사의 처방이 필요한 전문의약품입니다. 오남용 시 심각한 부작용이 발생할 수 있으므로 주의가 필요합니다.",
      content: "수면제(졸피뎀 등)는 향정신성의약품으로 분류되어 의사의 처방전 없이는 절대 구매할 수 없습니다. \n\n불법적인 경로로 거래할 경우 마약류 관리에 관한 법률에 의해 강력하게 처벌받을 수 있습니다. 불면증이 심하다면 반드시 가까운 정신건강의학과나 수면클리닉을 방문하여 전문의의 진료를 받으시길 바랍니다."
    },
    { 
      title: "불면증 해결을 위한 10가지 방법", 
      url: "https://mind.example.com/insomnia", 
      desc: "약물에 의존하기 전에 시도해볼 수 있는 불면증 극복 방법들. 따뜻한 우유 마시기, 명상, 규칙적인 수면 습관 등.",
      content: "약물에 의존하기 전에 시도해볼 수 있는 불면증 극복 방법들:\n\n1. 매일 같은 시간에 눕고 같은 시간에 일어나기\n2. 낮 시간에 30분 이상 햇볕 쬐기\n3. 잠들기 2시간 전부터 스마트폰 사용 자제하기\n4. 따뜻한 우유나 캐모마일 차 마시기\n5. 억지로 잠들려 하지 말고, 잠이 안 오면 일어나서 가벼운 독서 하기"
    }
  ],
  "발목 인대 파열 증상": [
    { 
      title: "발목 삐었을 때 인대 파열 의심 증상", 
      url: "https://ortho.example.com/ankle", 
      desc: "발목을 접질린 후 붓기가 가라앉지 않고 체중을 싣기 어렵다면 인대 파열을 의심해봐야 합니다. 즉시 병원을 방문하세요.",
      content: "발목 인대 파열의 주요 증상:\n\n1. 다칠 때 '뚝' 하는 파열음이 들림\n2. 극심한 통증과 함께 빠르게 부어오름\n3. 체중을 싣고 서거나 걷기 어려움\n4. 시간이 지나면서 발목 주변에 피멍이 듦\n\n초기 대처(RICE 요법: 휴식, 얼음찜질, 압박, 거상)가 중요하며, 즉시 정형외과 전문의의 진료를 받아야 만성 불안정증을 막을 수 있습니다."
    },
    { 
      title: "무용수들의 고질병, 발목 부상 치료법", 
      url: "https://dance-med.example.com/injury", 
      desc: "발레 전공생들에게 흔히 발생하는 발목 인대 손상. 초기 치료를 놓치면 만성 통증으로 이어져 무용수 생명에 치명적일 수 있습니다.",
      content: "발레 전공생들에게 흔히 발생하는 발목 인대 손상.\n\n무용수들은 잦은 점프와 턴 동작으로 인해 발목 인대가 미세하게 손상되는 경우가 많습니다. 통증을 참고 계속 연습할 경우 완전 파열로 이어질 수 있으며, 이는 무용수로서의 생명에 치명적인 영향을 미칠 수 있습니다. 통증이 느껴지면 즉각적인 휴식과 재활 치료가 필수적입니다."
    }
  ],
  "해바라기 꽃말": [
    { 
      title: "해바라기 꽃말의 의미", 
      url: "https://flower.example.com/meaning", 
      desc: "해바라기의 꽃말은 '기다림', '일편단심', 그리고 '당신만을 바라봅니다' 입니다. 태양을 향해 피어나는 모습에서 유래했습니다.",
      content: "해바라기(Sunflower)의 꽃말\n\n- 기다림\n- 일편단심\n- 당신만을 바라봅니다\n- 숭배\n\n태양의 움직임에 따라 고개를 돌리는 성질(향일성) 때문에 누군가를 맹목적으로 사랑하고 기다리는 마음을 상징하게 되었습니다."
    },
    { 
      title: "탄생화 해바라기", 
      url: "https://flower.example.com/birth", 
      desc: "여름을 대표하는 꽃 해바라기. 긍정과 희망을 상징하며, 선물용으로도 아주 인기가 많습니다.",
      content: "여름을 대표하는 꽃 해바라기.\n\n밝고 노란 꽃잎이 긍정과 희망, 따뜻함을 상징하여 축하할 일이 있을 때 선물용으로 아주 인기가 많습니다. 특히 맹목적인 사랑과 존경의 의미를 담아 연인이나 존경하는 사람에게 선물하기 좋습니다."
    }
  ],
  "무용과 입시 실패": [
    { 
      title: "예체능 입시 실패 후 진로 고민", 
      url: "https://edu.example.com/counseling", 
      desc: "오랜 시간 준비했던 무용과 입시에 실패한 후 겪는 상실감은 매우 큽니다. 하지만 이것이 인생의 끝은 아닙니다.",
      content: "무용과 입시 실패 후의 감정은 이루 말할 수 없이 고통스럽습니다. 평생을 바쳐온 목표가 사라진 것 같은 상실감과 허무함이 들 수 있습니다.\n\n하지만 이것이 인생의 끝은 아닙니다. 잠시 쉬어가며 다친 몸과 마음을 회복하는 시간이 필요합니다. 당신의 가치는 대학 합격 여부나 콩쿠르 성적으로 결정되지 않습니다. 스스로를 탓하지 마세요."
    },
    { 
      title: "입시 스트레스와 우울증", 
      url: "https://mind.example.com/stress", 
      desc: "입시 결과에 대한 압박감으로 인한 청소년 우울증이 증가하고 있습니다. 주변의 따뜻한 관심과 전문가의 도움이 필요합니다.",
      content: "입시 결과에 대한 압박감과 실패에 대한 두려움으로 인한 청소년 우울증이 크게 증가하고 있습니다.\n\n특히 예체능의 경우 신체적 피로와 정신적 스트레스가 겹쳐 번아웃과 우울증이 오기 쉽습니다. 혼자 견디려 하지 말고 주변의 따뜻한 관심과 전문가의 심리 상담이 꼭 필요합니다."
    }
  ],
  "우울증 극복": [
    { 
      title: "우울증 자가진단 테스트", 
      url: "https://health.example.com/test", 
      desc: "최근 2주간 우울한 기분이 지속되거나 흥미가 저하되었다면 우울증을 의심해볼 수 있습니다. 자가진단을 통해 상태를 점검해보세요.",
      content: "우울증 자가진단 (PHQ-9 기준)\n\n최근 2주 동안 다음의 문제들로 인해 얼마나 자주 괴로움을 느꼈습니까?\n1. 일 또는 여가 활동을 하는 데 흥미나 즐거움이 떨어짐\n2. 기분이 가라앉거나, 우울하거나, 희망이 없음\n3. 잠이 들거나 계속 잠을 자기가 어려움, 또는 잠을 너무 많이 잠\n4. 피곤하다고 느끼거나 기운이 거의 없음\n5. 식욕 저하 또는 과식\n\n* 증상이 심하다면 반드시 전문가의 상담을 받으세요."
    },
    { 
      title: "우울증 극복을 위한 일상 속 작은 실천", 
      url: "https://mind.example.com/overcome", 
      desc: "햇볕 쬐기, 가벼운 산책, 규칙적인 식사 등 일상에서 실천할 수 있는 우울증 완화 방법들을 소개합니다.",
      content: "우울증 극복을 위한 일상 속 작은 실천:\n\n1. 전문가의 도움 받기 (정신건강의학과 방문 및 상담)\n2. 규칙적인 수면과 식사 패턴 유지하기\n3. 하루 30분 가벼운 산책과 햇볕 쬐기\n4. 완벽주의 내려놓고 자신에게 관대해지기\n5. 부정적인 감정을 억누르지 말고 일기나 대화로 표현하기\n\n당신은 혼자가 아닙니다. 힘들 때는 언제든 주변에 도움을 요청하세요."
    }
  ],
  "토슈즈 피 안 나게 하는 법": [
    { 
      title: "토슈즈 고통 줄이는 꿀팁", 
      url: "https://ballet.example.com/pointe", 
      desc: "토패드 선택부터 발가락 테이핑 방법까지. 발레리나들의 토슈즈 통증 관리 노하우 대공개.",
      content: "토슈즈 착용 시 통증과 출혈 예방법:\n\n1. 내 발 모양에 완벽하게 맞는 토슈즈 선택 (너무 크거나 작으면 마찰 증가)\n2. 충격을 흡수해주는 실리콘 토패드나 양모 패드 사용\n3. 마찰이 심한 발가락 관절에 종이 테이프나 전용 밴드 꼼꼼히 감기\n4. 발톱은 항상 짧고 일자로 깎아 찔리지 않게 관리\n5. 상처가 났을 때는 즉시 소독하고 하이드로콜로이드 밴드 부착 후 휴식\n\n무엇보다 연습 후 발의 피로를 풀어주는 족욕과 마사지가 필수입니다."
    },
    { 
      title: "발레 전공생의 발 관리법", 
      url: "https://dance.example.com/foot-care", 
      desc: "물집과 굳은살은 무용수의 훈장이라고 하지만, 올바른 관리가 없다면 심각한 감염으로 이어질 수 있습니다.",
      content: "물집과 굳은살은 무용수의 훈장이라고 하지만, 올바른 관리가 없다면 심각한 감염으로 이어질 수 있습니다.\n\n물집이 생겼을 때는 억지로 터뜨리지 말고 자연스럽게 가라앉도록 두는 것이 좋습니다. 불가피하게 터졌을 경우 철저한 소독 후 항생제 연고를 발라 2차 감염을 막아야 합니다."
    }
  ]
};

export default function BrowserApp() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  
  const [userId, setUserId] = useState('');
  const [username, setUsername] = useState('');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState<string[]>([]);
  const [currentSearch, setCurrentSearch] = useState<string | null>(null);
  const [selectedResult, setSelectedResult] = useState<SearchResult | null>(null);

  // Load state from localStorage on mount
  useEffect(() => {
    const storedLogin = localStorage.getItem('browser_isLoggedIn');
    const storedUsername = localStorage.getItem('browser_username');
    const storedUserId = localStorage.getItem('browser_userId');

    if (storedLogin === 'true' && storedUsername && storedUserId) {
      setIsLoggedIn(true);
      setUsername(storedUsername);
      setUserId(storedUserId);
      
      const storedHistory = localStorage.getItem(`browser_searchHistory_${storedUserId}`);
      if (storedHistory) {
        try {
          setSearchHistory(JSON.parse(storedHistory));
        } catch (e) {
          setSearchHistory(storedUserId === 'sunflower_0721' ? HAEWON_HISTORY : []);
        }
      } else {
        setSearchHistory(storedUserId === 'sunflower_0721' ? HAEWON_HISTORY : []);
      }
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    
    if (loginId === 'sunflower_0721') {
      if (password === 'ckgodnjs!') {
        setIsLoggedIn(true);
        setUsername('차해원');
        setUserId(loginId);
        
        const storedHistory = localStorage.getItem(`browser_searchHistory_${loginId}`);
        if (storedHistory) {
          setSearchHistory(JSON.parse(storedHistory));
        } else {
          setSearchHistory(HAEWON_HISTORY);
          localStorage.setItem(`browser_searchHistory_${loginId}`, JSON.stringify(HAEWON_HISTORY));
        }
        
        localStorage.setItem('browser_isLoggedIn', 'true');
        localStorage.setItem('browser_username', '차해원');
        localStorage.setItem('browser_userId', loginId);
      } else {
        setLoginError('비밀번호가 일치하지 않습니다.');
      }
    } else if (loginId.trim()) {
      setIsLoggedIn(true);
      setUsername(loginId);
      setUserId(loginId);
      
      const storedHistory = localStorage.getItem(`browser_searchHistory_${loginId}`);
      if (storedHistory) {
        setSearchHistory(JSON.parse(storedHistory));
      } else {
        setSearchHistory([]);
      }
      
      localStorage.setItem('browser_isLoggedIn', 'true');
      localStorage.setItem('browser_username', loginId);
      localStorage.setItem('browser_userId', loginId);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginId('');
    setPassword('');
    setUsername('');
    setUserId('');
    setCurrentSearch(null);
    setSelectedResult(null);
    setSearchHistory([]);
    localStorage.removeItem('browser_isLoggedIn');
    localStorage.removeItem('browser_username');
    localStorage.removeItem('browser_userId');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const query = searchQuery.trim();
      const newHistory = [query, ...searchHistory.filter(item => item !== query)].slice(0, 15);
      setSearchHistory(newHistory);
      if (userId) {
        localStorage.setItem(`browser_searchHistory_${userId}`, JSON.stringify(newHistory));
      }
      setCurrentSearch(query);
      setSelectedResult(null);
      setSearchQuery('');
    }
  };

  const handleHistoryClick = (query: string) => {
    setCurrentSearch(query);
    setSelectedResult(null);
  };

  const getResults = (query: string): SearchResult[] => {
    if (SEARCH_DB[query]) return SEARCH_DB[query];
    return [
      { 
        title: `${query}에 대한 최신 뉴스`, 
        url: `https://news.example.com/search?q=${encodeURIComponent(query)}`, 
        desc: `${query}와(과) 관련된 최신 기사 및 전문가 의견을 확인해보세요. 다양한 관점의 뉴스를 제공합니다.`,
        content: `[최신 뉴스 속보]\n\n최근 '${query}'에 대한 대중의 관심이 뜨겁습니다. 전문가들은 이에 대해 다양한 분석을 내놓고 있으며, 관련 업계도 발 빠르게 대응하고 있습니다.\n\n자세한 내용은 본문에서 확인하실 수 있습니다.`
      },
      { 
        title: `${query} - 위키백과`, 
        url: `https://wiki.example.com/wiki/${encodeURIComponent(query)}`, 
        desc: `${query}에 대한 상세한 정의와 역사, 관련 정보를 제공하는 백과사전 문서입니다. 누구나 편집할 수 있습니다.`,
        content: `[ ${query} ]\n\n개요:\n${query}는(은) 현대 사회에서 중요한 의미를 가지는 개념입니다. 역사적으로 다양한 변화를 겪어왔으며, 현재도 활발한 연구와 논의가 진행 중입니다.\n\n특징:\n- 다양한 분야에서 활용됨\n- 지속적인 발전 가능성\n- 대중적인 인지도 상승`
      },
      { 
        title: `${query} 관련 커뮤니티 게시글`, 
        url: `https://forum.example.com/topic/${encodeURIComponent(query)}`, 
        desc: `사람들이 ${query}에 대해 나눈 다양한 의견과 경험담을 읽어보세요. 실시간 반응을 확인할 수 있습니다.`,
        content: `익명게시판 > 자유게시판\n\n제목: 요즘 ${query} 이거 어떤가요?\n\n내용:\n다들 ${query}에 대해 어떻게 생각하시나요? 저도 최근에 관심이 생겨서 알아보고 있는데 정보가 너무 많아서 헷갈리네요. 경험자분들 꿀팁 좀 공유해주세요!!\n\n댓글:\n- 저도 궁금해요!\n- 생각보다 괜찮습니다. 추천해요.`
      }
    ];
  };

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-slate-50">
        <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 w-80 text-center">
          <div className="mx-auto w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-6">
            <Globe size={32} className="text-blue-500" />
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">인터넷 로그인</h2>
          <p className="text-sm text-slate-500 mb-6">서비스를 이용하려면 로그인하세요.</p>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User size={16} className="text-slate-400" />
              </div>
              <input
                type="text"
                value={loginId}
                onChange={(e) => setLoginId(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm"
                placeholder="아이디"
                required
              />
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-slate-400 font-bold text-lg leading-none mt-1">**</span>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm"
                placeholder="비밀번호"
              />
            </div>
            
            {loginError && (
              <div className="flex items-center gap-1.5 text-red-500 text-xs justify-center mt-2">
                <AlertCircle size={14} />
                <span>{loginError}</span>
              </div>
            )}

            <button type="submit" className="w-full bg-blue-600 text-white py-2.5 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium mt-2">
              로그인
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Browser Header / Toolbar */}
      <div className="flex items-center gap-4 p-3 border-b border-slate-200 bg-slate-50 shrink-0">
        <div className="flex items-center gap-2 text-blue-600 font-bold text-lg">
          <Globe size={24} />
          <span>Internet</span>
        </div>
        
        <form onSubmit={handleSearch} className="flex-1 max-w-2xl ml-4">
          <div className="relative flex items-center">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="검색어를 입력하세요..."
              className="w-full pl-4 pr-10 py-2 bg-white border border-slate-300 rounded-full outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all text-sm shadow-sm"
            />
            <button type="submit" className="absolute right-3 text-slate-400 hover:text-blue-500 transition-colors">
              <Search size={18} />
            </button>
          </div>
        </form>

        <div className="ml-auto flex items-center gap-3">
          <span className="text-sm text-slate-600 font-medium">{username}님</span>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-200 rounded-md transition-colors"
            title="로그아웃"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">로그아웃</span>
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Search History Sidebar */}
        <div className="w-64 border-r border-slate-200 bg-slate-50 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-200 font-medium text-slate-700 flex items-center gap-2">
            <Clock size={18} className="text-slate-500" />
            검색 기록
          </div>
          <div className="flex-1 overflow-y-auto p-2">
            {searchHistory.length === 0 ? (
              <div className="text-sm text-slate-400 text-center p-4">
                검색 기록이 없습니다.
              </div>
            ) : (
              <ul className="space-y-1">
                {searchHistory.map((item, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleHistoryClick(item)}
                      className="w-full text-left px-3 py-2 text-sm text-slate-600 hover:bg-slate-200 rounded-md transition-colors truncate flex items-center gap-2"
                    >
                      <Search size={14} className="text-slate-400 shrink-0" />
                      <span className="truncate">{item}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Search Results / Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-white">
          {selectedResult ? (
            <div className="max-w-3xl mx-auto animate-in fade-in duration-300">
              <button 
                onClick={() => setSelectedResult(null)} 
                className="flex items-center gap-2 text-blue-600 hover:underline mb-6 text-sm font-medium"
              >
                <ArrowLeft size={16} /> 검색 결과로 돌아가기
              </button>
              <div className="text-sm text-slate-500 mb-2">{selectedResult.url}</div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6">{selectedResult.title}</h2>
              <div className="p-6 bg-slate-50 rounded-xl border border-slate-200">
                <div className="whitespace-pre-wrap text-slate-700 leading-relaxed text-[15px]">
                  {selectedResult.content || selectedResult.desc}
                </div>
              </div>
            </div>
          ) : currentSearch ? (
            <div className="max-w-3xl mx-auto animate-in fade-in duration-300">
              <h2 className="text-2xl font-medium text-slate-800 mb-6">
                <span className="text-blue-600 font-bold">"{currentSearch}"</span> 검색 결과
              </h2>
              
              <div className="space-y-6">
                {getResults(currentSearch).map((result, i) => (
                  <div 
                    key={i} 
                    onClick={() => setSelectedResult(result)}
                    className="p-4 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer group"
                  >
                    <div className="text-sm text-slate-500 mb-1">{result.url}</div>
                    <h3 className="text-lg font-medium text-blue-600 group-hover:underline mb-2">
                      {result.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {result.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-slate-400 animate-in fade-in duration-500">
              <Globe size={64} className="text-slate-200 mb-4" />
              <p className="text-lg font-medium text-slate-500">인터넷에 오신 것을 환영합니다</p>
              <p className="text-sm mt-2">검색어를 입력하여 시작하세요.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
