import React from 'react';

const images = [
  { id: 0, src: 'https://i.postimg.cc/fyRtTw15/2019-02-14.png', alt: '엄마와 함께한 졸업식', caption: '엄마와 함께한 졸업식' },
  { id: 101, src: 'https://i.postimg.cc/s213XM2v/20260311_142513_035_0000020.png', alt: '내가 가장 좋아하는 장소', caption: '내가 가장 좋아하는 장소' },
  { id: 102, src: 'https://i.postimg.cc/ZnxGjmRZ/20260311-142432-035-0000017.png', alt: '여름방학', caption: '여름방학' },
  { id: 103, src: 'https://i.postimg.cc/QNYk9PSH/2026.png', alt: '발레연습중', caption: '발레연습중' },
  { id: 104, src: 'https://i.postimg.cc/zDhKvBLd/202.png', alt: '입시 발레', caption: '입시 발레' },
];

export default function GalleryApp() {
  return (
    <div className="p-6 bg-slate-50 min-h-full">
      <h1 className="text-xl font-bold mb-6 text-slate-800 border-b pb-2 tracking-wide">사진첩</h1>
      <div className="grid grid-cols-2 gap-4">
        {images.map(img => (
          <div key={img.id} className="bg-white p-2 border border-slate-200 rounded shadow-sm group hover:shadow-md transition-shadow">
            <div className="aspect-[4/3] overflow-hidden bg-slate-100 mb-3 rounded">
              <img 
                src={img.src} 
                alt={img.alt} 
                referrerPolicy="no-referrer" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
              />
            </div>
            <p className="text-[11px] text-slate-500 text-center font-serif leading-relaxed px-1">
              {img.caption}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
