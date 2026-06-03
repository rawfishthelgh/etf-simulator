const roadmapItems = [
  "월 투자 가능 금액 입력",
  "투자성향별 모델 포트폴리오",
  "ETF 직접 구성",
  "ISA 한도/세금 간이 계산",
  "적립식 투자 시뮬레이션",
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-between px-5 py-8 sm:px-8 lg:px-10">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 pb-5">
          <div>
            <p className="text-sm font-semibold text-forest">
              교육용 모델 포트폴리오 시뮬레이터
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-normal text-ink sm:text-3xl">
              투자성향별 ISA ETF 투자 시뮬레이터
            </h1>
          </div>
          <span className="rounded-full border border-forest/30 px-3 py-1 text-sm font-medium text-forest">
            MVP 0단계
          </span>
        </header>

        <div className="grid flex-1 items-center gap-8 py-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="max-w-2xl text-lg leading-8 text-ink/75">
              월 투자 가능 금액과 투자성향을 바탕으로 국내 상장 미국 ETF
              포트폴리오를 구성하고, ISA 한도와 세금 효과까지 함께 확인하는
              시뮬레이터를 개발 중입니다.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {roadmapItems.map((item) => (
                <div
                  key={item}
                  className="border border-ink/10 bg-white/70 px-4 py-4 shadow-sm"
                >
                  <p className="text-sm font-semibold text-ink">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border border-ink/10 bg-white p-5 shadow-sm">
            <div className="border-b border-ink/10 pb-4">
              <p className="text-sm font-semibold text-forest">
                다음 구현 단계
              </p>
              <h2 className="mt-2 text-xl font-bold text-ink">
                도메인 모델과 ETF 데이터셋 구축
              </h2>
            </div>
            <dl className="mt-5 grid gap-4">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-ink/65">ETF 후보군</dt>
                <dd className="text-base font-bold text-ink">274개</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-ink/65">기본 수익률 기준</dt>
                <dd className="text-base font-bold text-ink">최근 5년</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-sm text-ink/65">배포 목표</dt>
                <dd className="text-base font-bold text-ink">Vercel</dd>
              </div>
            </dl>
          </div>
        </div>

        <footer className="border-t border-ink/10 pt-5 text-sm leading-6 text-ink/60">
          본 서비스는 투자 권유가 아닌 교육용 시뮬레이션 도구로 개발
          중입니다. 과거 수익률은 미래 성과를 보장하지 않습니다.
        </footer>
      </section>
    </main>
  );
}
