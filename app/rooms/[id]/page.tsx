import { properties } from "../../properties";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function RoomDetailPage({ params }: PageProps) {
  const { id } = await params;
  const property = properties.find((item) => item.id === id);

  if (!property) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f2eb] px-6">
        <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-black/5">
          <h1 className="text-3xl font-black">매물을 찾을 수 없습니다</h1>
          <p className="mt-4 text-zinc-600">
            매물이 삭제되었거나 주소가 변경되었을 수 있습니다.
          </p>
          <a
            href="/"
            className="mt-8 inline-block rounded-full bg-blue-950 px-6 py-3 font-bold text-white"
          >
            메인으로 돌아가기
          </a>
        </div>
      </main>
    );
  }

  const smsText = encodeURIComponent(
    `안녕하세요. 부산집톡에서 본 [${property.title}] 매물 문의드립니다.`
  );

  return (
    <main className="min-h-screen bg-[#f5f2eb] text-zinc-900">
      <header className="bg-zinc-950 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <a href="/" className="text-2xl font-black">
            부산집톡
          </a>
          <a href="/" className="text-sm font-bold text-zinc-300 hover:text-white">
            목록으로
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
{property.image ? (
  <img
    src={property.image}
    alt={property.title}
    className="h-[420px] w-full rounded-[2rem] object-cover shadow-sm ring-1 ring-black/5"
  />
) : (
  <div className="flex h-[420px] items-center justify-center rounded-[2rem] bg-gradient-to-br from-blue-100 to-slate-100 text-blue-900 shadow-sm ring-1 ring-black/5">
    사진 준비중
  </div>
)}

            <div className="mt-8 rounded-[2rem] bg-white p-8 shadow-sm ring-1 ring-black/5">
              <p className="mb-3 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-800">
                {property.type}
              </p>

              <h1 className="text-4xl font-black tracking-tight">
                {property.title}
              </h1>

              <p className="mt-3 text-zinc-500">{property.location}</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <Info label="가격" value={property.price} />
                <Info label="거래유형" value={property.dealType} />
                <Info label="관리비" value={property.maintenance} />
                <Info label="면적" value={property.size} />
                <Info label="층수" value={property.floor} />
                <Info label="입주가능일" value={property.moveIn} />
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-black">옵션/특징</h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {property.options.map((option) => (
                    <span
                      key={option}
                      className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-bold text-zinc-700"
                    >
                      {option}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <h2 className="text-xl font-black">매물 설명</h2>
                <p className="mt-4 leading-8 text-zinc-700">
                  {property.description}
                </p>
              </div>

              <div className="mt-8 rounded-2xl bg-amber-50 p-5 text-amber-900">
                <h2 className="font-black">확인사항</h2>
                <p className="mt-2 leading-7">{property.caution}</p>
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-[2rem] bg-zinc-950 p-8 text-white shadow-xl">
            <p className="text-sm font-bold text-blue-200">CONTACT</p>
            <h2 className="mt-3 text-3xl font-black">이 매물 문의하기</h2>
            <p className="mt-4 leading-7 text-zinc-300">
              방문 전 가능 여부와 상세 조건을 먼저 확인해주세요.
            </p>

            <div className="mt-8 flex flex-col gap-3">
              <a
                href="tel:01024884812"
                className="rounded-full bg-white px-6 py-4 text-center font-bold text-zinc-950"
              >
                전화 상담
              </a>
              <a
                href={`sms:01024884812?body=${smsText}`}
                className="rounded-full bg-blue-600 px-6 py-4 text-center font-bold text-white"
              >
                문자 문의
              </a>
              <a
                href="#"
                className="rounded-full border border-white/30 px-6 py-4 text-center font-bold text-white"
              >
                카톡 상담
              </a>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6 text-sm leading-7 text-zinc-400">
              <p>몬스터부동산공인중개사사무소</p>
              <p>대표 공인중개사: 김상필</p>
              <p>등록번호: 26350-2024-00059</p>
              <p>상담번호: 010-2488-4812</p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-zinc-50 p-5">
      <p className="text-sm font-bold text-zinc-500">{label}</p>
      <p className="mt-2 text-lg font-black text-zinc-950">{value}</p>
    </div>
  );
}