import Link from "next/link";
import { SiteChrome } from "../components/site-chrome";

export default function AlliancePage() {
  return (
    <SiteChrome>
      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20 animate-fade-up">
        <p className="text-xs font-medium tracking-[0.08em] text-[var(--gray600)]">
          ALLIANCE
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tighter text-[var(--black)] md:text-5xl">
          제휴문의
        </h1>
        <p className="mt-5 max-w-3xl text-base font-normal leading-7 text-[var(--gray800)]">
          전시 기관, 문화 브랜드, 콘텐츠 파트너와 함께 전시 경험의 접근성과
          개인화를 확장하고자 합니다. 제안 내용을 보내주시면 검토 후 안내드립니다.
        </p>
      </section>

      <section className="border-y border-[var(--gray200)] bg-[var(--backgroundCream)] animate-soft-reveal delay-100">
        <div className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
          <div className="rounded-xl border border-[var(--gray200)] bg-white p-8 animate-fade-up delay-100">
            <h2 className="text-2xl font-semibold tracking-tighter text-[var(--black)]">
              문의 접수 안내
            </h2>
            <ul className="mt-5 space-y-2 text-sm font-medium leading-6 text-[var(--gray800)]">
              <li>• 기관/브랜드명 및 담당자 정보</li>
              <li>• 제휴 목적 (전시 홍보, 데이터 협력, 공동 프로그램 등)</li>
              <li>• 기대 효과 및 진행 희망 일정</li>
            </ul>
            <Link
              href="mailto:jeonlogofficial@gmail.com"
              className="mt-7 inline-flex rounded-md bg-[var(--primary300)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--primary500)]"
            >
              jeonlogofficial@gmail.com
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20 animate-fade-up delay-200">
        <h2 className="text-3xl font-semibold tracking-tighter text-[var(--black)]">
          제휴 가능 분야
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-100">
            <h3 className="text-lg font-semibold">전시 홍보 협력</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              신규/기획 전시를 사용자 취향 기반으로 효과적으로 노출합니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-200">
            <h3 className="text-lg font-semibold">데이터 협력</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              관람객 반응 데이터를 통해 전시 운영 의사결정에 도움을 제공합니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-300">
            <h3 className="text-lg font-semibold">커뮤니티 프로그램</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              기록/후기 기반 참여형 캠페인으로 전시 경험을 확장합니다.
            </p>
          </article>
        </div>
      </section>

      <section className="border-y border-[var(--gray200)] bg-[var(--backgroundCream)] animate-soft-reveal delay-300">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
          <h2 className="text-3xl font-semibold tracking-tighter text-[var(--black)]">
            진행 프로세스
          </h2>
          <ol className="mt-8 grid gap-4 text-sm text-[var(--gray800)] md:grid-cols-4">
            <li className="rounded-xl border border-[var(--gray200)] bg-white p-5 animate-fade-up delay-100">1. 제안 접수</li>
            <li className="rounded-xl border border-[var(--gray200)] bg-white p-5 animate-fade-up delay-200">2. 내부 검토</li>
            <li className="rounded-xl border border-[var(--gray200)] bg-white p-5 animate-fade-up delay-300">3. 미팅/조율</li>
            <li className="rounded-xl border border-[var(--gray200)] bg-white p-5 animate-fade-up delay-400">4. 실행 계획 확정</li>
          </ol>
        </div>
      </section>
    </SiteChrome>
  );
}
