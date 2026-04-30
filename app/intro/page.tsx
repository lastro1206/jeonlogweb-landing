import { SiteChrome } from "../components/site-chrome";

export default function IntroPage() {
  return (
    <SiteChrome>
      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20 animate-fade-up">
        <p className="text-xs font-medium tracking-[0.08em] text-[var(--gray600)]">
          SERVICE INTRO
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tighter text-[var(--black)] md:text-5xl">
          전:록 소개
        </h1>
        <p className="mt-5 max-w-3xl text-base font-normal leading-7 text-[var(--gray800)]">
          전:록은 전시를 단순히 나열하는 서비스가 아니라, 탐색하고 저장하고
          관람하고 기록하고 공유하는 과정을 하나의 경험으로 설계한 플랫폼입니다.
        </p>
      </section>

      <section className="border-y border-[var(--gray200)] bg-[var(--backgroundCream)] animate-soft-reveal delay-100">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-14 sm:px-6 sm:py-16 md:py-20 md:grid-cols-3">
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-100">
            <h2 className="text-xl font-semibold tracking-tighter text-[var(--black)]">
              더 정교한 개인화 시작
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              인상 깊었던 전시와 현재 관심 전시를 직접 선택해 개인화 알고리즘을
              정밀하게 활성화합니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-200">
            <h2 className="text-xl font-semibold tracking-tighter text-[var(--black)]">
              개인 맞춤형 전시 추천
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              인기순 나열이 아닌 취향, 연령대, 관심 주제 기반으로 전시를
              큐레이션하여 더 빠른 선택을 돕습니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-300">
            <h2 className="text-xl font-semibold tracking-tighter text-[var(--black)]">
              감상 기록과 공유
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              전시 사진과 후기를 기록하고 공유하며, 공감과 댓글을 통해 전시
              경험을 커뮤니티로 확장합니다.
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20 animate-fade-up delay-200">
        <h2 className="text-3xl font-semibold tracking-tighter text-[var(--black)]">
          서비스 흐름
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-[var(--gray200)] bg-white p-5 animate-fade-up delay-100">
            <p className="text-sm font-semibold">탐색</p>
            <p className="mt-2 text-sm text-[var(--gray800)]">추천/카테고리로 전시 발견</p>
          </div>
          <div className="rounded-xl border border-[var(--gray200)] bg-white p-5 animate-fade-up delay-200">
            <p className="text-sm font-semibold">저장</p>
            <p className="mt-2 text-sm text-[var(--gray800)]">찜과 알림으로 관심 전시 관리</p>
          </div>
          <div className="rounded-xl border border-[var(--gray200)] bg-white p-5 animate-fade-up delay-300">
            <p className="text-sm font-semibold">관람</p>
            <p className="mt-2 text-sm text-[var(--gray800)]">위치/일정/상세정보 확인</p>
          </div>
          <div className="rounded-xl border border-[var(--gray200)] bg-white p-5 animate-fade-up delay-400">
            <p className="text-sm font-semibold">기록/공유</p>
            <p className="mt-2 text-sm text-[var(--gray800)]">후기 작성과 커뮤니티 확장</p>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--gray200)] bg-[var(--backgroundCream)] animate-soft-reveal delay-300">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
          <h2 className="text-3xl font-semibold tracking-tighter text-[var(--black)]">
            왜 전:록인가요?
          </h2>
          <ul className="mt-6 grid gap-3 text-sm text-[var(--gray800)] md:grid-cols-2">
            <li className="rounded-lg border border-[var(--gray200)] bg-white p-4 animate-fade-up delay-100">
              여러 플랫폼을 오가던 탐색 과정을 하나로 통합합니다.
            </li>
            <li className="rounded-lg border border-[var(--gray200)] bg-white p-4 animate-fade-up delay-200">
              개인 취향 기반 추천으로 선택의 피로를 줄여줍니다.
            </li>
            <li className="rounded-lg border border-[var(--gray200)] bg-white p-4 animate-fade-up delay-300">
              기록과 공유를 통해 단발성 관람을 지속 경험으로 바꿉니다.
            </li>
            <li className="rounded-lg border border-[var(--gray200)] bg-white p-4 animate-fade-up delay-400">
              전시 기관 정보까지 깊이 있게 제공해 관람 준비를 돕습니다.
            </li>
          </ul>
        </div>
      </section>
    </SiteChrome>
  );
}
