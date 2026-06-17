"use client";

import { useState } from "react";
import { properties } from "./properties";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("전체");
  const [selectedDealType, setSelectedDealType] = useState("전체");

  const categories = [
    "전체",
    "원룸",
    "투룸/쓰리룸",
    "빌라",
    "아파트",
    "오피스텔",
    "단기임대",
  ];

  const dealTypes = ["전체", "월세", "전세", "매매"];

  const filteredProperties = properties.filter((item) => {
    const categoryMatched =
      selectedCategory === "전체" || item.type === selectedCategory;

    const dealTypeMatched =
      selectedDealType === "전체" || item.dealType === selectedDealType;

    return categoryMatched && dealTypeMatched;
  });

  return (
    <main className="min-h-screen bg-[#f5f2eb] text-zinc-900">
      <section className="bg-gradient-to-br from-blue-950 via-slate-950 to-zinc-900 text-white">
        <div className="mx-auto flex min-h-[680px] max-w-6xl flex-col px-6 py-8">
          <header className="flex items-center justify-between">
            <div className="text-2xl font-black tracking-tight">부산집톡</div>

            <nav className="hidden gap-8 text-sm text-zinc-300 md:flex">
              <a href="#properties" className="hover:text-white">
                매물보기
              </a>
              <a href="/register-property" className="hover:text-white">
                집 내놓기
              </a>
              <a href="/register-customer" className="hover:text-white">
                조건등록
              </a>
            </nav>
          </header>

          <div className="flex flex-1 items-center">
            <div className="max-w-3xl py-20">
              <p className="mb-5 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-zinc-200">
                부산 원룸 · 투룸 · 빌라 · 아파트 · 오피스텔 · 단기임대
              </p>

              <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
                부산에서
                <br />
                집 구할 땐,
                <br />
                부산집톡
              </h1>

              <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-300 md:text-xl">
                원룸, 투룸, 쓰리룸, 빌라, 아파트, 오피스텔, 단기임대까지.
                부산 지역 주거용 매물을 쉽고 빠르게 확인하세요.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#properties"
                  className="rounded-full bg-white px-7 py-4 text-center font-bold text-zinc-950 transition hover:bg-zinc-200"
                >
                  집 찾기
                </a>
                <a
                  href="/register-property"
                  className="rounded-full border border-white/30 px-7 py-4 text-center font-bold text-white transition hover:bg-white/10"
                >
                  집 내놓기
                </a>
                <a
                  href="/register-customer"
                  className="rounded-full border border-white/30 px-7 py-4 text-center font-bold text-white transition hover:bg-white/10"
                >
                  조건 등록하기
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-white/30 px-7 py-4 text-center font-bold text-white transition hover:bg-white/10"
                >
                  상담 문의
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="grid gap-3 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-black/5 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-2xl px-4 py-3 text-sm font-bold transition ${
                selectedCategory === category
                  ? "bg-blue-950 text-white"
                  : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-6">
        <div className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-black/5">
          <div className="mb-4 flex items-center justify-between gap-4">
            <h3 className="text-sm font-black text-zinc-900">거래유형</h3>
            <p className="text-xs text-zinc-500">
              원하는 거래 방식을 선택하세요
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {dealTypes.map((dealType) => (
              <button
                key={dealType}
                onClick={() => setSelectedDealType(dealType)}
                className={`rounded-full px-4 py-3 text-sm font-bold transition ${
                  selectedDealType === dealType
                    ? "bg-blue-950 text-white"
                    : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200"
                }`}
              >
                {dealType}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section id="properties" className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-bold text-blue-700">
              RECOMMENDED ROOMS
            </p>
            <h2 className="text-4xl font-black tracking-tight">
              추천 주거 매물
            </h2>
          </div>
          <p className="max-w-xl text-zinc-600">
            원룸, 투룸, 쓰리룸, 빌라, 아파트, 오피스텔, 단기임대 매물을
            한눈에 비교할 수 있습니다.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {filteredProperties.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-xl"
            >
{item.image ? (
  <img
    src={item.image}
    alt={item.title}
    className="h-52 w-full object-cover"
  />
) : (
  <div className="flex h-52 items-center justify-center bg-gradient-to-br from-blue-100 to-slate-100 text-blue-900">
    사진 준비중
  </div>
)}

              <div className="p-6">
                <div className="mb-3 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-800">
                  {item.type}
                </div>

                <h3 className="text-xl font-black">{item.title}</h3>
                <p className="mt-2 text-sm text-zinc-500">{item.location}</p>

                <div className="mt-5 space-y-2 text-sm">
                  <p className="text-lg font-black text-zinc-950">
                    {item.price}
                  </p>
                  <p className="text-zinc-700">면적 {item.size}</p>
                  <p className="text-zinc-700">{item.maintenance}</p>
                  <p className="text-zinc-700">층수 {item.floor}</p>
                  <p className="text-zinc-700">입주 {item.moveIn}</p>
                </div>

                <p className="mt-5 text-sm leading-6 text-zinc-600">
                  {item.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.options.map((option) => (
                    <span
                      key={option}
                      className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold text-zinc-700"
                    >
                      {option}
                    </span>
                  ))}
                </div>

                <a
                  href={`/rooms/${item.id}`}
                  className="mt-6 block rounded-2xl bg-blue-950 px-5 py-3 text-center font-bold text-white transition hover:bg-blue-900"
                >
                  자세히 보기
                </a>
              </div>
            </article>
          ))}

          {filteredProperties.length === 0 && (
            <div className="rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-black/5 md:col-span-3">
              <h3 className="text-2xl font-black">
                조건에 맞는 매물이 없습니다
              </h3>
              <p className="mt-3 text-zinc-500">
                다른 카테고리나 거래유형을 선택해보세요.
              </p>
            </div>
          )}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
        <div className="rounded-[2rem] bg-zinc-950 p-8 text-white md:p-12">
          <p className="mb-3 text-sm font-bold text-blue-200">CONTACT</p>
          <h2 className="text-4xl font-black">부산집톡 상담문의</h2>
          <p className="mt-5 max-w-2xl leading-8 text-zinc-300">
            원룸, 투룸, 쓰리룸, 빌라, 아파트, 오피스텔, 단기임대 문의가
            필요하시면 편하게 연락주세요.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="tel:01024884812"
              className="rounded-full bg-white px-7 py-4 text-center font-bold text-zinc-950"
            >
              전화 상담
            </a>
            <a
              href="sms:01024884812?body=안녕하세요. 부산집톡에서 매물 문의드립니다."
              className="rounded-full bg-blue-600 px-7 py-4 text-center font-bold text-white"
            >
              문자 문의
            </a>
            <a
              href="#"
              className="rounded-full border border-white/30 px-7 py-4 text-center font-bold text-white"
            >
              카톡 상담
            </a>
          </div>

          <div className="mt-10 border-t border-white/10 pt-8 text-sm leading-7 text-zinc-400">
            <p>몬스터부동산공인중개사사무소</p>
            <p>대표 공인중개사: 김상필</p>
            <p>등록번호: 26350-2024-00059</p>
            <p>주소: 부산 해운대구 해운대역 푸르지오더원 상가동 212호</p>
            <p>상담번호: 010-2488-4812</p>
          </div>
        </div>
      </section>
    </main>
  );
}