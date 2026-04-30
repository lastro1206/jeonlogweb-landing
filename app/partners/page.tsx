import { SiteChrome } from "../components/site-chrome";

export default function PartnersPage() {
  return (
    <SiteChrome>
      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20 animate-fade-up">
        <p className="text-xs font-medium tracking-[0.08em] text-[var(--gray600)]">
          PARTNERS
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tighter text-[var(--black)] md:text-5xl">
          파트너스
        </h1>
        <p className="mt-5 max-w-3xl text-base font-normal leading-7 text-[var(--gray800)]">
          전:록은 현재 약 18개의 국내 미술관과 함께하고 있으며,
          관람객에게 더 정확한 정보와 개인화된 전시 경험을 제공하기 위해 협력합니다.
        </p>
      </section>

      <section className="border-y border-[var(--gray200)] bg-[var(--backgroundCream)] animate-soft-reveal delay-100">
        <div className="mx-auto grid w-full max-w-6xl gap-4 px-4 py-14 sm:px-6 sm:py-16 md:py-20 md:grid-cols-3">
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-100">
            <h2 className="text-xl font-semibold tracking-tighter text-[var(--black)]">
              전시 기관 상세 안내
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              위치 정보뿐 아니라 내부/외부 사진, 이동 동선, 기관 철학과 전시
              맥락까지 담아 관람 준비를 돕습니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-200">
            <h2 className="text-xl font-semibold tracking-tighter text-[var(--black)]">
              관람객 인사이트
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              찜, 클릭, 기록, 공유 데이터 기반으로 관람객 성향을 파악하고,
              전시 운영에 참고할 수 있는 인사이트를 제공합니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-300">
            <h2 className="text-xl font-semibold tracking-tighter text-[var(--black)]">
              함께 만드는 접근성
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              누구나 전시에 쉽게 접근할 수 있도록 정보 접근성과 큐레이션 품질을
              파트너와 함께 개선해 나갑니다.
            </p>
          </article>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20 animate-fade-up delay-200">
        <h2 className="text-3xl font-semibold tracking-tighter text-[var(--black)]">
          협업 방식
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-100">
            <h3 className="text-lg font-semibold">정보 연동</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              전시 일정, 위치, 기관 정보를 최신 상태로 반영합니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-200">
            <h3 className="text-lg font-semibold">콘텐츠 협력</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              기관별 기획전 콘텐츠를 사용자 친화적으로 전달합니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-300">
            <h3 className="text-lg font-semibold">인사이트 공유</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              사용자 반응 데이터를 기반으로 관람객 이해를 함께 높입니다.
            </p>
          </article>
        </div>
      </section>

      <section className="border-y border-[var(--gray200)] bg-[var(--backgroundCream)] animate-soft-reveal delay-300">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
          <h2 className="text-3xl font-semibold tracking-tighter text-[var(--black)]">
            함께 기대하는 효과
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-100">
              <p className="text-sm font-semibold">관람객 측면</p>
              <p className="mt-2 text-sm text-[var(--gray800)]">
                더 정확한 정보와 개인화 추천으로 관람 결정 시간이 단축됩니다.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-200">
              <p className="text-sm font-semibold">기관 측면</p>
              <p className="mt-2 text-sm text-[var(--gray800)]">
                관람객 행동 기반 인사이트로 전시 운영/홍보 전략을 고도화할 수 있습니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
