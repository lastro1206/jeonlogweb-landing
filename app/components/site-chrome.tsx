import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";

const navItems = [
  { href: "/intro", label: "전:록 소개" },
  { href: "/alliance", label: "제휴문의" },
  { href: "/partners", label: "파트너스" },
];

type SiteChromeProps = {
  children: ReactNode;
};

export function SiteChrome({ children }: SiteChromeProps) {
  return (
    <div className='min-h-screen bg-[var(--backgroundWarm)] text-[var(--black)]'>
      <header className='border-b border-[var(--primary500)] bg-[var(--primary300)]'>
        <div className='mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-3 sm:px-6 md:flex-row md:gap-4 md:py-4'>
          <Link
            href='/'
            className='flex items-center'>
            <Image
              src='/headerLogo.png'
              alt='Jeon:log'
              width={140}
              height={32}
              priority
              className='h-7 w-auto sm:h-8'
            />
          </Link>
          <nav className='flex w-full flex-wrap items-center justify-center gap-1 text-xs font-medium sm:gap-2 sm:text-sm md:w-auto md:justify-end'>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className='rounded-md px-2.5 py-1.5 text-white transition hover:bg-[var(--primary500)] sm:px-3 sm:py-2'>
                {item.label}
              </Link>
            ))}
            <Link
              href='/download'
              className='rounded-md bg-white px-3 py-1.5 font-semibold text-[var(--primary500)] transition hover:bg-[var(--backgroundCream)] sm:px-4 sm:py-2'>
              앱 다운로드
            </Link>
          </nav>
        </div>
      </header>

      <main className='flex-1'>{children}</main>

      <footer className='border-t border-[var(--gray200)] bg-[var(--gray50)]'>
        <div className='mx-auto grid w-full max-w-6xl gap-8 px-4 py-12 sm:px-6 sm:py-14 md:grid-cols-3'>
          <div>
            <p className='text-base font-semibold text-[var(--black)]'>
              Jeon:log
            </p>
            <p className='mt-3 text-sm font-normal leading-6 text-[var(--gray800)]'>
              전시를 기록하고 추천하는 플랫폼,
              <br />
              예술을 더 가깝게 일상 속으로 연결합니다.
            </p>
          </div>
          <div>
            <p className='text-sm font-semibold text-[var(--black)]'>
              회사 정보
            </p>
            <ul className='mt-3 space-y-2 text-sm font-medium text-[var(--gray800)]'>
              <li>대표자: 권혁준</li>
              <li>이메일: jeonlogofficial@gmail.com</li>
              <li>인스타그램: @jeonlog.mag</li>
            </ul>
          </div>
          <div>
            <p className='text-sm font-semibold text-[var(--black)]'>
              바로가기
            </p>
            <ul className='mt-3 space-y-2 text-sm font-medium text-[var(--gray800)]'>
              <li>
                <Link href='/intro'>전:록 소개</Link>
              </li>
              <li>
                <Link href='/partners'>파트너스</Link>
              </li>
              <li>
                <Link href='/alliance'>제휴문의</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className='border-t border-[var(--gray200)] py-4 text-center text-xs text-[var(--gray600)]'>
          © {new Date().getFullYear()} Jeon:log. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
