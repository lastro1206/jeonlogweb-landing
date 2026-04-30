import Link from "next/link";
import { SiteChrome } from "./components/site-chrome";

export default function Home() {
  return (
    <SiteChrome>
      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-24 animate-fade-up">
        <p className="mb-4 text-xs font-medium tracking-[0.08em] text-[var(--gray600)]">
          당신만을 위한 전시 추천 플랫폼
        </p>
        <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tighter text-[var(--black)] md:text-6xl">
          전시를 기록하고, 추천하다.
          <br className="hidden md:block" /> 예술을 더 가깝게, 일상 속으로.
        </h1>
        <p className="mt-6 max-w-2xl text-base font-normal leading-7 text-[var(--gray800)]">
          전시 하나를 고르기 위해 여러 플랫폼을 오가야 했던 탐색의 불편함을
          전:록이 하나의 흐름으로 연결합니다.
        </p>
        <div className="mt-8 flex flex-wrap gap-2 sm:gap-3">
          <Link
            href="/download"
            className="rounded-md bg-[var(--primary300)] px-5 py-3 text-sm font-medium text-white transition hover:bg-[var(--primary500)]"
          >
            앱 다운로드
          </Link>
          <Link
            href="/intro"
            className="rounded-md border border-[var(--gray200)] bg-white px-5 py-3 text-sm font-medium text-[var(--black)]"
          >
            전:록 소개 보기
          </Link>
        </div>
      </section>

      <section className="border-y border-[var(--gray200)] bg-[var(--backgroundCream)] animate-soft-reveal delay-100">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-14 sm:px-6 sm:py-16 md:py-20 md:grid-cols-2">
          <Link
            href="/intro"
            className="rounded-xl border border-[var(--gray200)] bg-white p-6 transition hover:border-[var(--primary300)] animate-fade-up delay-100"
          >
            <h2 className="text-2xl font-semibold tracking-tighter text-[var(--black)]">
              전:록 소개
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              전시 탐색부터 기록, 공유까지 전:록의 전체 경험을 소개합니다.
            </p>
          </Link>
          <Link
            href="/partners"
            className="rounded-xl border border-[var(--gray200)] bg-white p-6 transition hover:border-[var(--primary300)] animate-fade-up delay-200"
          >
            <h2 className="text-2xl font-semibold tracking-tighter text-[var(--black)]">
              파트너스
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              함께하는 미술관과 협업 방향, 파트너 프로그램을 확인할 수 있습니다.
            </p>
          </Link>
          <Link
            href="/alliance"
            className="rounded-xl border border-[var(--gray200)] bg-white p-6 transition hover:border-[var(--primary300)] animate-fade-up delay-300"
          >
            <h2 className="text-2xl font-semibold tracking-tighter text-[var(--black)]">
              제휴문의
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              기관 및 브랜드 제휴 제안 방법과 접수 프로세스를 안내합니다.
            </p>
          </Link>
          <Link
            href="/download"
            className="rounded-xl border border-[var(--gray200)] bg-[var(--primaryLight)] p-6 transition hover:border-[var(--primary300)] animate-fade-up delay-400"
          >
            <h2 className="text-2xl font-semibold tracking-tighter text-[var(--black)]">
              앱 다운로드
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              개인화 전시 추천을 시작할 수 있는 앱 설치 정보를 제공합니다.
            </p>
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20 animate-fade-up delay-200">
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-100">
            <p className="text-xs font-medium text-[var(--gray600)]">STEP 01</p>
            <h3 className="mt-2 text-lg font-semibold text-[var(--black)]">탐색</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              서울 전시 정보를 한 곳에서 모아보고 취향 기반 추천으로 탐색 시간을 줄입니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-200">
            <p className="text-xs font-medium text-[var(--gray600)]">STEP 02</p>
            <h3 className="mt-2 text-lg font-semibold text-[var(--black)]">기록</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              다녀온 전시의 감상과 사진을 기록해 나만의 전시 아카이브를 만듭니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-300">
            <p className="text-xs font-medium text-[var(--gray600)]">STEP 03</p>
            <h3 className="mt-2 text-lg font-semibold text-[var(--black)]">공유</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              후기와 공감으로 사용자 간 취향을 연결하고 다음 전시 선택을 돕습니다.
            </p>
          </article>
        </div>
      </section>

      <section className="border-y border-[var(--gray200)] bg-[var(--backgroundCream)] animate-soft-reveal delay-300">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
          <h2 className="text-3xl font-semibold tracking-tighter text-[var(--black)]">
            전:록이 만드는 가치
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-[var(--gray200)] bg-white p-5 animate-fade-up delay-100">
              <p className="text-sm font-semibold text-[var(--black)]">접근성</p>
              <p className="mt-2 text-sm text-[var(--gray800)]">누구나 쉽게 전시를 찾고 경험할 수 있는 환경</p>
            </div>
            <div className="rounded-xl border border-[var(--gray200)] bg-white p-5 animate-fade-up delay-200">
              <p className="text-sm font-semibold text-[var(--black)]">개인화</p>
              <p className="mt-2 text-sm text-[var(--gray800)]">취향과 행동 데이터를 반영한 나다운 전시 추천</p>
            </div>
            <div className="rounded-xl border border-[var(--gray200)] bg-white p-5 animate-fade-up delay-300">
              <p className="text-sm font-semibold text-[var(--black)]">연결과 공감</p>
              <p className="mt-2 text-sm text-[var(--gray800)]">기록과 커뮤니티를 통해 전시 경험을 함께 확장</p>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
