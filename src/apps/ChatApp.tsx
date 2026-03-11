import { useState, useRef, useEffect } from 'react';
import { Send, ChevronLeft, User, School, GraduationCap } from 'lucide-react';
import { sendMessage } from '../lib/gemini';
import Markdown from 'react-markdown';

interface Message {
  role: 'user' | 'model' | 'system';
  text: string;
}

type RoomId = 'teacher' | 'school' | 'mom';

interface Room {
  id: RoomId;
  name: string;
  icon: React.ReactNode;
  lastMessage: string;
  messages: Message[];
  isAi: boolean;
}

const INITIAL_ROOMS: Record<RoomId, Room> = {
  teacher: {
    id: 'teacher',
    name: '담임선생님',
    icon: <GraduationCap size={18} />,
    lastMessage: '그래, 콩쿨 준비하느라 힘들텐데 몸 관리 잘하고.',
    isAi: false,
    messages: [
      { role: 'system', text: '2017. 09. 10.' },
      { role: 'model', text: '해원아, 내일 방과후에 진로 상담 잊지 않았지? 어머님이랑은 통화했다. 대한예술여자고등학교 무용과 진학하는 걸로 확정해서 원서 넣을테니 내일 도장 가져오렴.' },
      { role: 'user', text: '네 선생님. 내일 뵙겠습니다.' },
      { role: 'model', text: '그래, 콩쿨 준비하느라 힘들텐데 몸 관리 잘하고.' }
    ]
  },
  school: {
    id: 'school',
    name: '대한예술여자고등학교',
    icon: <School size={18} />,
    lastMessage: '[합격통지서] 차해원 학생의 합격을 축하합니다.',
    isAi: false,
    messages: [
      { role: 'system', text: '2017. 12. 28.' },
      { role: 'model', text: '[대한예술여자고등학교]\n\n2018학년도 신입생 전형 합격을 축하드립니다.\n\n- 수험번호: 2018-0421\n- 성명: 차해원\n- 합격 전공: 무용과 (발레 전공)\n\n* 예비소집일: 01월 10일(수) 14:00\n* 장소: 본교 대강당\n\n자랑스러운 대한예술여자고등학교의 학생이 되신 것을 진심으로 환영합니다.' }
    ]
  },
  mom: {
    id: 'mom',
    name: '엄마',
    icon: <User size={18} />,
    lastMessage: '이번 콩쿨이 얼마나 중요한지 알지? 엄마는 우리 해원이 믿어.',
    isAi: false,
    messages: [
      { role: 'system', text: '2020. 01. 05.' },
      { role: 'model', text: '해원아, 오늘 연습 늦게 끝나니? 데리러 갈까?' },
      { role: 'user', text: '아니요 혼자 갈 수 있어요' },
      { role: 'model', text: '그래. 발목은 좀 어때? 무리하지 말고, 원장선생님 말씀 잘 듣고.' },
      { role: 'model', text: '이번 콩쿨이 얼마나 중요한지 알지? 엄마는 우리 해원이 믿어.' }
    ]
  }
};

export default function ChatApp() {
  const [rooms, setRooms] = useState<Record<RoomId, Room>>(INITIAL_ROOMS);
  const [activeRoomId, setActiveRoomId] = useState<RoomId | null>(null);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeRoom = activeRoomId ? rooms[activeRoomId] : null;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeRoom?.messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || !activeRoomId || !activeRoom?.isAi) return;

    const userMsg = input.trim();
    setInput('');
    
    setRooms(prev => ({
      ...prev,
      [activeRoomId]: {
        ...prev[activeRoomId],
        lastMessage: userMsg,
        messages: [...prev[activeRoomId].messages, { role: 'user', text: userMsg }]
      }
    }));
    
    setIsLoading(true);

    try {
      const responseText = await sendMessage(activeRoom.messages, userMsg);
      setRooms(prev => ({
        ...prev,
        [activeRoomId]: {
          ...prev[activeRoomId],
          lastMessage: responseText,
          messages: [...prev[activeRoomId].messages, { role: 'model', text: responseText }]
        }
      }));
    } catch (error: any) {
      console.error(error);
      const errorMessage = error?.message || '... (응답이 없습니다)';
      setRooms(prev => ({
        ...prev,
        [activeRoomId]: {
          ...prev[activeRoomId],
          lastMessage: errorMessage,
          messages: [...prev[activeRoomId].messages, { role: 'model', text: errorMessage }]
        }
      }));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex h-full bg-[#f8fafc] relative overflow-hidden">
      {/* Sidebar (List) */}
      <div className={`w-full sm:w-64 bg-white border-r border-slate-200 flex flex-col absolute sm:relative h-full z-10 transition-transform duration-300 ${activeRoomId ? '-translate-x-full sm:translate-x-0' : 'translate-x-0'}`}>
        <div className="h-14 border-b border-slate-200 flex items-center px-4 font-bold text-slate-800 bg-slate-50 shrink-0">
          메시지
        </div>
        <div className="flex-1 overflow-y-auto">
          {Object.values(rooms).map(room => (
            <button
              key={room.id}
              onClick={() => setActiveRoomId(room.id)}
              className={`w-full text-left p-4 border-b border-slate-100 hover:bg-slate-50 transition-colors flex gap-3 items-center ${activeRoomId === room.id ? 'bg-slate-100' : ''}`}
            >
              <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 shrink-0">
                {room.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-slate-800 text-sm truncate">{room.name}</div>
                <div className="text-xs text-slate-500 truncate mt-0.5">{room.lastMessage}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className={`flex-1 flex flex-col bg-[#f8fafc] absolute sm:relative w-full h-full transition-transform duration-300 ${activeRoomId ? 'translate-x-0' : 'translate-x-full sm:translate-x-0'}`}>
        {activeRoom ? (
          <>
            <div className="h-14 border-b border-slate-200 flex items-center px-4 bg-white shrink-0 gap-3">
              <button 
                onClick={() => setActiveRoomId(null)}
                className="sm:hidden p-1.5 -ml-1.5 hover:bg-slate-100 rounded-full text-slate-600"
              >
                <ChevronLeft size={20} />
              </button>
              <div className="font-medium text-slate-800">{activeRoom.name}</div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {activeRoom.messages.map((msg, i) => (
                msg.role === 'system' ? (
                  <div key={i} className="flex justify-center my-4">
                    <div className="bg-slate-200/60 text-slate-500 text-xs px-3 py-1 rounded-full">
                      {msg.text}
                    </div>
                  </div>
                ) : (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-2xl px-5 py-4 ${
                      msg.role === 'user' 
                        ? 'bg-slate-800 text-white rounded-br-sm shadow-md' 
                        : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm shadow-sm'
                    }`}>
                      {msg.role === 'user' ? (
                        <div className="whitespace-pre-wrap text-sm">{msg.text}</div>
                      ) : (
                        <div className="markdown-body text-sm leading-relaxed text-slate-700">
                          <Markdown>{msg.text}</Markdown>
                        </div>
                      )}
                    </div>
                  </div>
                )
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-slate-200 rounded-2xl rounded-bl-sm px-5 py-4 shadow-sm flex gap-1.5 items-center h-12">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
            
            {activeRoom.isAi ? (
              <div className="p-4 bg-white border-t border-slate-200 shrink-0">
                <div className="flex items-center gap-2 bg-slate-100 rounded-full px-4 py-2 border border-slate-200 focus-within:border-slate-400 focus-within:ring-2 focus-within:ring-slate-100 transition-all">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="메시지를 입력하세요..."
                    className="flex-1 bg-transparent outline-none text-sm text-slate-700 placeholder:text-slate-400"
                  />
                  <button 
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="text-slate-600 disabled:text-slate-300 p-1.5 hover:bg-slate-200 rounded-full transition-colors"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-4 bg-slate-50 border-t border-slate-200 shrink-0 text-center text-xs text-slate-400">
                이 대화방에서는 메시지를 보낼 수 없습니다.
              </div>
            )}
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-400 text-sm hidden sm:flex">
            대화방을 선택해주세요.
          </div>
        )}
      </div>
    </div>
  );
}
