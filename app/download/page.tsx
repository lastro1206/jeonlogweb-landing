import Link from "next/link";
import { SiteChrome } from "../components/site-chrome";

export default function DownloadPage() {
  return (
    <SiteChrome>
      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20 animate-fade-up">
        <p className="text-xs font-medium tracking-[0.08em] text-[var(--gray600)]">
          DOWNLOAD
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tighter text-[var(--black)] md:text-5xl">
          앱 다운로드
        </h1>
        <p className="mt-5 max-w-3xl text-base font-normal leading-7 text-[var(--gray800)]">
          서울 지역 전시 정보를 한곳에서 탐색하고, 취향 기반 추천과 감상 기록을
          시작해보세요. 배포 채널 확정 후 실제 스토어 링크로 교체하면 됩니다.
        </p>
      </section>

      <section className="border-y border-[var(--gray200)] bg-[var(--backgroundCream)] animate-soft-reveal delay-100">
        <div className="mx-auto grid w-full max-w-4xl gap-4 px-4 py-14 sm:px-6 sm:py-16 md:py-20 md:grid-cols-2">
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-100">
            <h2 className="text-xl font-semibold tracking-tighter text-[var(--black)]">
              iOS
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              개인화 전시 추천, 실시간 검색어, 감상 기록 기능을 iPhone에서 이용하세요.
            </p>
            <Link
              href="https://apps.apple.com/app/jeon-log/id6757150249"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex rounded-md bg-[var(--primary300)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--primary500)]"
            >
              iOS 다운로드
            </Link>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-200">
            <h2 className="text-xl font-semibold tracking-tighter text-[var(--black)]">
              Android
            </h2>
            <p className="mt-3 text-sm font-normal leading-6 text-[var(--gray800)]">
              취향 기반 탐색부터 후기 공유까지 전:록의 전체 흐름을 Android에서 경험하세요.
            </p>
            <Link
              href="#"
              className="mt-6 inline-flex rounded-md bg-[var(--primary300)] px-4 py-2 text-sm font-medium text-white transition hover:bg-[var(--primary500)]"
            >
              Android 다운로드
            </Link>
          </article>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20 animate-fade-up delay-200">
        <h2 className="text-3xl font-semibold tracking-tighter text-[var(--black)]">
          앱에서 가능한 경험
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-100">
            <h3 className="text-lg font-semibold">개인화 추천</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              선호 전시/작가 기반으로 나에게 맞는 전시를 추천합니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-200">
            <h3 className="text-lg font-semibold">실시간 탐색</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              검색어 트렌드와 키워드 검색으로 지금 주목받는 전시를 확인합니다.
            </p>
          </article>
          <article className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-300">
            <h3 className="text-lg font-semibold">기록 공유</h3>
            <p className="mt-2 text-sm text-[var(--gray800)]">
              감상 후기 작성과 커뮤니티 공유로 관람 경험을 확장합니다.
            </p>
          </article>
        </div>
      </section>

      <section className="border-y border-[var(--gray200)] bg-[var(--backgroundCream)] animate-soft-reveal delay-300">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
          <h2 className="text-3xl font-semibold tracking-tighter text-[var(--black)]">
            다운로드 전 확인
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-100">
              <p className="text-sm font-semibold">iOS</p>
              <p className="mt-2 text-sm text-[var(--gray800)]">
                App Store에서 설치 후 회원가입/간편 로그인으로 바로 시작할 수 있습니다.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--gray200)] bg-white p-6 animate-fade-up delay-200">
              <p className="text-sm font-semibold">Android</p>
              <p className="mt-2 text-sm text-[var(--gray800)]">
                Android 스토어 링크는 배포 완료 후 즉시 연결될 예정입니다.
              </p>
            </div>
          </div>
        </div>
      </section>
    </SiteChrome>
  );
}
