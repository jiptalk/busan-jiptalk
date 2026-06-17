"use client";

import { useState } from "react";
import { supabase } from "../../lib/supabase";

export default function RegisterCustomerPage() {
  const [submitted, setSubmitted] = useState(false);

async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();

  const form = event.currentTarget;
  const formData = new FormData(form);

  const requiredOptions = formData.getAll("requiredOptions").map(String);

  const { error } = await supabase.from("customer_requests").insert({
    customer_name: formData.get("customerName"),
    phone: formData.get("phone"),
    preferred_location: formData.get("preferredLocation"),
    property_type: formData.get("propertyType"),
    deal_type: formData.get("dealType"),
    deposit_budget: formData.get("depositBudget"),
    monthly_budget: formData.get("monthlyBudget"),
    sale_budget: formData.get("saleBudget"),
    move_in_date: formData.get("moveInDate"),
    required_options: requiredOptions,
    memo: formData.get("memo"),
  });

  if (error) {
    console.error(error);
    alert("저장 중 오류가 발생했습니다.");
    return;
  }

  setSubmitted(true);
  form.reset();
}

  return (
    <main className="min-h-screen bg-[#f5f2eb] text-zinc-900">
      <header className="bg-zinc-950 text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <a href="/" className="text-2xl font-black">
            부산집톡
          </a>
          <a href="/" className="text-sm font-bold text-zinc-300 hover:text-white">
            메인으로
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-8">
          <p className="mb-3 text-sm font-black text-blue-700">
            CUSTOMER REQUEST
          </p>
          <h1 className="text-4xl font-black tracking-tight">
            찾는 조건 등록하기
          </h1>
          <p className="mt-4 leading-7 text-zinc-600">
            원하는 지역, 예산, 입주일, 필수 조건을 남겨주시면 조건에 맞는
            매물을 확인 후 연락드리겠습니다.
          </p>
        </div>

        {submitted && (
          <div className="mb-6 rounded-3xl bg-blue-950 p-6 text-white">
            <h2 className="text-2xl font-black">
              조건 등록 신청이 접수되었습니다.
            </h2>
            <p className="mt-3 text-blue-100">
              현재는 테스트 단계라 실제 저장은 되지 않습니다.
            </p>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-black/5 md:p-8"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Field name="customerName" label="이름" placeholder="홍길동" />
            <Field name="phone" label="연락처" placeholder="010-0000-0000" />
            <Field name="preferredLocation" label="희망지역" placeholder="예: 해운대 중동, 센텀, 연산동" />

            <SelectField
              name="propertyType"
              label="희망 매물종류"
              options={["원룸", "투룸/쓰리룸", "빌라", "아파트", "오피스텔", "단기임대", "상관없음"]}
            />

            <SelectField
              name="dealType"
              label="거래유형"
              options={["월세", "전세", "매매", "단기임대", "상관없음"]}
            />

            <Field name="depositBudget" label="보증금 예산" placeholder="예: 500만원 이하" />
            <Field name="monthlyBudget" label="월세 예산" placeholder="예: 70만원 이하" />
            <Field name="saleBudget" label="전세/매매 예산" placeholder="예: 4억대" />
            <Field name="moveInDate" label="입주희망일" placeholder="예: 즉시 / 7월 초 / 협의" />
          </div>

          <div className="mt-6">
            <p className="mb-3 text-sm font-black text-zinc-800">
              필수조건
            </p>
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {[
                "풀옵션",
                "엘리베이터",
                "주차가능",
                "전입신고 가능",
                "반려동물 가능",
                "역세권",
                "신축/준신축",
                "단기임대",
                "보안 좋은 곳",
              ].map((item) => (
                <label
                  key={item}
                  className="flex cursor-pointer items-center gap-2 rounded-2xl bg-zinc-50 px-4 py-3 text-sm font-bold text-zinc-700"
                >
                  <input type="checkbox" className="h-4 w-4 accent-blue-700" />
                  {item}
                </label>
              ))}
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm font-black text-zinc-800">
              기타 요청사항
            </label>
            <textarea
              name="memo"
              className="min-h-32 w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none focus:border-blue-700"
              placeholder="예: 조용한 곳이면 좋겠습니다. 관리비 포함 80만원 이하를 원합니다."
            />
          </div>

          <label className="mt-6 flex items-start gap-3 text-sm text-zinc-600">
            <input required type="checkbox" className="mt-1 h-4 w-4 accent-blue-700" />
            개인정보 수집 및 이용에 동의합니다. 입력하신 정보는 매물 상담 및 중개 의뢰 확인 목적으로만 사용됩니다.
          </label>

          <button
            type="submit"
            className="mt-8 w-full rounded-2xl bg-blue-950 px-6 py-4 text-center font-black text-white transition hover:bg-blue-900"
          >
            조건 등록 신청하기
          </button>
        </form>
      </section>
    </main>
  );
}

function Field({
  name,
  label,
  placeholder,
}: {
  name: string;
  label: string;
  placeholder: string;
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-black text-zinc-800">
        {label}
      </span>
      <input
        name={name}
        className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none focus:border-blue-700"
        placeholder={placeholder}
      />
    </label>
  );
}

function SelectField({
  name,
  label,
  options,
}: {
  name: string;
  label: string;
  options: string[];
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-black text-zinc-800">
        {label}
      </span>
      <select
        name={name}
        className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-3 outline-none focus:border-blue-700"
      >
        <option value="">선택해주세요</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}
