export default function ProfileApp() {
  return (
    <div className="p-8 font-serif text-slate-800 bg-white min-h-full">
      <div className="text-center mb-8 border-b-2 border-slate-800 pb-4">
        <h2 className="text-lg text-slate-600 mb-2 font-medium tracking-wide">대한예술여자고등학교 무용과</h2>
        <h1 className="text-3xl font-bold tracking-widest">자기소개서</h1>
      </div>

      <div className="mb-8 flex justify-end">
        <table className="border-collapse border border-slate-400 text-sm text-center">
          <tbody>
            <tr>
              <th className="border border-slate-400 bg-slate-100 px-6 py-2 font-medium">성명</th>
              <td className="border border-slate-400 px-6 py-2">차해원 (車海媛)</td>
            </tr>
            <tr>
              <th className="border border-slate-400 bg-slate-100 px-6 py-2 font-medium">생년월일</th>
              <td className="border border-slate-400 px-6 py-2">200X년 7월 21일</td>
            </tr>
            <tr>
              <th className="border border-slate-400 bg-slate-100 px-6 py-2 font-medium">소속</th>
              <td className="border border-slate-400 px-6 py-2">대한예술여자고등학교 무용과</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="space-y-8 text-[15px] leading-relaxed">
        <section>
          <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
            <span className="w-1 h-4 bg-slate-800 inline-block"></span>
            성장 과정
          </h2>
          <p className="indent-4 text-justify">
            어릴 적부터 무용실의 거울 앞은 제게 가장 익숙한 공간이었습니다. 뛰어난 재능을 가졌다는 주변의 과분한 칭찬과 기대 속에서, 저는 그 믿음에 보답하기 위해 하루도 빠짐없이 토슈즈의 끈을 묶었습니다. 정해진 동작을 오차 없이 수행해 냈을 때 쏟아지는 박수소리는 제가 발레를 계속하게 만드는 가장 큰 이유였습니다. 주어진 역할을 완벽하게 소화해 내는 법을 배우며, 저는 무대 위에서 가장 빛날 수 있는 무용수로 성장해 왔습니다.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
            <span className="w-1 h-4 bg-slate-800 inline-block"></span>
            성격의 장단점
          </h2>
          <p className="indent-4 text-justify">
            저의 가장 큰 장점은 철저한 자기 관리와 책임감입니다. 선생님과 안무가가 요구하는 바를 정확히 파악하고, 작품이 의도한 바를 오차 없이 표현해 내는 것에 익숙합니다. 주변 사람들을 배려하고 조화롭게 어울리는 성격 덕분에 군무에서도 훌륭한 팀워크를 발휘합니다. 다만, 타인의 기대에 부응하려는 마음이 커서 종종 제 자신에게 지나치게 엄격해진다는 단점이 있습니다. 하지만 이 또한 더 완벽한 무대를 완성하기 위한 원동력으로 삼아 끊임없이 연습에 매진하고 있습니다.
          </p>
        </section>

        <section>
          <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
            <span className="w-1 h-4 bg-slate-800 inline-block"></span>
            지원 동기 및 포부
          </h2>
          <p className="indent-4 text-justify">
            클래식 발레는 제 삶의 궤적 그 자체입니다. 무대 위에서 핀 조명을 받을 때, 저는 비로소 제가 있어야 할 자리에 있다는 안정감을 느낍니다. 앞으로도 어떤 작품이 주어지든 안무가의 의도에 완벽하게 부합하는 무용수가 되겠습니다. 관객들에게는 아름다운 환상을, 지도자에게는 흔들림 없는 신뢰를 주는, 작품을 완성하는 완벽한 조각으로서 제게 주어진 역할을 끝까지 해내겠습니다.
          </p>
        </section>
      </div>
    </div>
  );
}
