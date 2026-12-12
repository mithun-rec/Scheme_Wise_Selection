import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react'

const api = import.meta.env.VITE_NEXORA_API_URL?.replace(/\/$/, '')

const revealLogo = `${import.meta.env.BASE_URL}nexora-reveal.gif`
const stillLogo = `${import.meta.env.BASE_URL}nexora-still.png`

const views = ['login', 'register', 'reset', 'terms', 'dashboard'] as const
type View = typeof views[number]

const currentView = (): View =>
  views.find(v => `#${v}` === location.hash) ?? 'login'

const inputStyle =
  'min-h-12 w-full rounded-lg border border-[#38342a] bg-[#101010] px-4 text-sm text-white placeholder:text-[#a6a19a] focus-visible:outline-[#d4af37]'

const sample: Record<string, string> = {
  fullName: 'Alex Example',
  email: 'alex@example.test',
  password: 'NexoraDemo123!',
  confirmPassword: 'NexoraDemo123!',
  dateOfBirth: '1998-06-15',
  community: 'Prefer not to say',
  caste: 'Prefer not to say',
  annualFamilyIncome: 'Prefer not to say',
  industry: 'Technology',
  businessName: 'Example Ventures',
  businessType: 'Sole proprietorship',
  businessLocation: 'Chennai, Tamil Nadu',
  businessStage: 'Planning to start',
  businessDescription: 'A small business seeking suitable financial support.',
}

// BRAND COMPONENT

function Brand({ large = false }: { large?: boolean }) {
  const [failed, setFailed] = useState(false)

  if (large && !failed) {
    return (
      <picture>

        <img
          src={revealLogo}
          onError={() => setFailed(true)}
          alt="Nexora — Find, Match, Apply"
          width={498}
          height={332}
          className="mx-auto h-auto max-h-[68svh] max-w-full object-contain"
        />
      </picture>
    )
  }

  if (!large && !failed) {
    return (
      <img
        src={stillLogo}
        onError={() => setFailed(true)}
        alt="Nexora — Find, Match, Apply"
        className="h-auto w-40 object-contain mix-blend-screen"
      />
    )
  }

  return (
    <div className={large ? 'text-center' : ''}>
      <div
        className={`font-display text-[#f5de9a] ${
          large
            ? 'text-6xl tracking-[.18em] sm:text-8xl'
            : 'text-2xl tracking-[.2em]'
        }`}
      >
        NEXORA
      </div>

      <div
        className={`mt-2 font-semibold text-[#d9bb65] ${
          large
            ? 'text-sm tracking-[.35em]'
            : 'text-xs tracking-[.16em]'
        }`}
      >
        FIND • MATCH • APPLY
      </div>
    </div>
  )
}

// FORM FIELD COMPONENT

function Field({
  name,
  label,
  type = 'text',
  placeholder,
  options,
  autoComplete,
  defaultValue,
}: {
  name: string
  label: string
  type?: string
  placeholder?: string
  options?: string[]
  autoComplete?: string
  defaultValue?: string
}) {
  const [visible, setVisible] = useState(false)

  return (
    <div className="min-w-0 space-y-2">
      <label
        className="block text-sm font-medium text-[#eee9de]"
        htmlFor={name}
      >
        {label}
      </label>

      <div className="relative">
        {options ? (
          <select
            required
            defaultValue={defaultValue ?? ""}
            id={name}
            name={name}
            className={inputStyle}
          >
            <option value="" disabled>
              Select an option
            </option>

            {options.map(o => (
              <option key={o}>{o}</option>
            ))}
          </select>
        ) : (
          <input
            required
            id={name}
            name={name}
            type={visible ? 'text' : type}
            placeholder={placeholder}
            defaultValue={defaultValue}
            autoComplete={autoComplete}
            minLength={
              autoComplete === 'new-password' ? 8 : undefined
            }
            max={
              type === 'date'
                ? new Date().toLocaleDateString('en-CA')
                : undefined
            }
            className={`${inputStyle} ${
              type === 'password' ? 'pr-20' : ''
            }`}
          />
        )}

        {type === 'password' && (
          <button
            type="button"
            aria-label={`${visible ? 'Hide' : 'Show'} ${label.toLowerCase()}`}
            aria-controls={name}
            aria-pressed={visible}
            onClick={() => setVisible(!visible)}
            className="absolute inset-y-0 right-1 min-w-14 px-2 text-sm text-[#f5de9a]"
          >
            {visible ? 'Hide' : 'Show'}
          </button>
        )}
      </div>
    </div>
  )
}

// MAIN PAGE FRAME

function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-svh flex-col overflow-hidden bg-[#080808] lg:grid lg:grid-cols-[.95fr_1.05fr]">

      <aside className="relative isolate flex flex-col overflow-hidden border-b border-[#30291a] bg-[#0d0c09] px-7 py-6 lg:sticky lg:top-0 lg:h-svh lg:border-r lg:border-b-0 lg:px-12 lg:py-10 xl:px-16">

        <svg
          aria-hidden="true"
          viewBox="0 0 700 900"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        >
          <defs>
            <radialGradient id="glow">
              <stop stopColor="#634518" stopOpacity=".42" />
              <stop offset="1" stopColor="#0b0a08" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="line" x2="0" y2="1">
              <stop stopColor="#d4af37" stopOpacity=".06" />
              <stop offset=".55" stopColor="#d4af37" stopOpacity=".34" />
              <stop offset="1" stopColor="#d4af37" stopOpacity=".06" />
            </linearGradient>
          </defs>

          <ellipse
            cx="389"
            cy="475"
            rx="420"
            ry="520"
            fill="url(#glow)"
          />

          {Array.from({ length: 23 }, (_, i) => (
            <path
              key={i}
              d={`M ${-240 + i * 20},910 C ${160 + i * 12},${680 - i * 10} ${-140 + i * 39},${470 + i * 2} ${415 + i * 23},-25`}
              stroke="url(#line)"
              fill="none"
            />
          ))}

          <circle
            cx="550"
            cy="267"
            r="4"
            fill="#f5de9a"
          />

          <circle
            cx="550"
            cy="267"
            r="11"
            stroke="#d4af37"
            strokeOpacity=".45"
            fill="none"
          />
        </svg>

        <Brand />

        <div className="hidden flex-1 flex-col justify-center lg:flex">
          <div className="mb-6 flex items-center gap-3 text-sm font-medium tracking-[.22em] text-[#f5de9a]">
            <span className="h-px w-8 bg-[#d4af37]" />
            THE OPPORTUNITY PLATFORM
          </div>

          <h1 className="font-display max-w-xl text-[clamp(3rem,5vw,5.5rem)] leading-[.99] tracking-[-.045em]">
            Your next move{' '}
            <em className="text-[#f5de9a]">
              starts here.
            </em>
          </h1>

          <p className="mt-7 max-w-xs text-base leading-7 text-[#d0c9bc]">
            Discover opportunities that fit your profile
            and take the next step with confidence.
          </p>
        </div>

        <div className="hidden items-center gap-4 border-t border-[#4c3d24] pt-5 text-xs tracking-[.2em] text-[#f5de9a] lg:flex">
          <span>01 / FIND</span>
          <span>·</span>
          <span>02 / MATCH</span>
          <span>·</span>
          <span>03 / APPLY</span>
        </div>
      </aside>

      <main className="flex min-w-0 flex-1 items-center justify-center px-5 py-10 sm:px-10 lg:py-12">
        {children}
      </main>
    </div>
  )
}


// DASHBOARD — frontend demonstration until the scheme API is connected

function Dashboard({
  fullName,
  industry,
  businessName,
  profileData,
  onSaveProfile,
  onLogout,
}: {
  fullName: string
  industry: string
  businessName: string
  profileData: Record<string, string>
  onSaveProfile: (data: Record<string, string>) => void
  onLogout: () => void
}) {
  const [prompt, setPrompt] = useState('')
  const [activePage, setActivePage] = useState('Overview')
  const [schemeType, setSchemeType] = useState<'All' | 'Government' | 'Private Bank'>('All')
  const [loanAmount, setLoanAmount] = useState(500000)
  const [annualRate, setAnnualRate] = useState(10)
  const [loanYears, setLoanYears] = useState(5)
  const [bankLocation, setBankLocation] = useState('')
  const [bankSearchLocation, setBankSearchLocation] = useState('')
  const [profileMessage, setProfileMessage] = useState('')
  const [chat, setChat] = useState<{ role: 'user' | 'assistant'; text: string }[]>([
    {
      role: 'assistant',
      text: 'Hello! Tell me about your business and the financial support you need. I can demonstrate the scheme-finder flow here. Verified scheme matching will be enabled after the scheme database and backend are connected.',
    },
  ])

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const question = prompt.trim()
    if (!question) return
    setChat(previous => [
      ...previous,
      { role: 'user', text: question },
      {
        role: 'assistant',
        text: 'Your request has been captured in this demo. Nexora will compare your business activity, location, business stage and funding requirement against its verified entrepreneur-scheme database once the backend is connected. No eligibility decision or live scheme match is being made yet.',
      },
    ])
    setPrompt('')
  }

  const card = 'rounded-2xl border border-[#393225] bg-[#151515] p-5'
  const muted = 'text-sm leading-6 text-[#bdb5a6]'
  const months = loanYears * 12
  const monthlyRate = annualRate / 1200
  const emi = months > 0 ? (monthlyRate === 0 ? loanAmount / months : loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months) / (Math.pow(1 + monthlyRate, months) - 1)) : 0
  const totalPayment = emi * months
  const totalInterest = totalPayment - loanAmount
  const formatINR = (value: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Number.isFinite(value) ? value : 0)

  return (
    <div className="min-h-svh bg-[#080808] text-white">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-[#393225] bg-[#0d0c09]/95 px-5 py-4 backdrop-blur sm:px-8">
        <a href="#dashboard" aria-label="Nexora dashboard" className="flex items-center gap-3">
          <Brand />
        </a>
        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-[#c8c2b7] sm:inline">Entrepreneur workspace</span>
          <button onClick={onLogout} className="rounded-lg border border-[#665530] px-4 py-2 text-sm font-semibold text-[#f5de9a] hover:bg-[#242016]">
            Sign out
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] gap-6 px-5 py-7 sm:px-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:py-9">
        <aside className="h-fit rounded-2xl border border-[#393225] bg-[#11100d] p-4">
          <p className="px-3 pb-3 text-xs font-semibold tracking-[.18em] text-[#d9bb65]">WORKSPACE</p>
          <nav className="grid grid-cols-2 gap-2 lg:grid-cols-1" aria-label="Dashboard navigation">
            {['Overview', 'AI Scheme Finder', 'Matched Schemes', 'EMI Calculator', 'Nearby Banks', 'My Profile'].map((item, index) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  if (item === 'AI Scheme Finder') {
                    setActivePage('Overview')
                    window.setTimeout(() => document.getElementById('scheme-finder')?.scrollIntoView({ behavior: 'smooth' }), 0)
                  } else {
                    setActivePage(item)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }
                }}
                aria-current={activePage === item || (item === 'AI Scheme Finder' && activePage === 'Overview') ? 'page' : undefined}
                className={`rounded-lg px-3 py-3 text-left text-sm transition-colors ${activePage === item || (index === 1 && activePage === 'Overview') ? 'bg-[#292315] text-[#f5de9a]' : 'text-[#c8c2b7] hover:bg-[#211e17]'}`}
              >
                {item}
              </button>
            ))}
          </nav>
          <div className="mt-5 hidden rounded-xl border border-[#665530] bg-[#211c12] p-3 lg:block">
            <p className="text-xs font-semibold text-[#f5de9a]">DEMO MODE</p>
            <p className="mt-1 text-xs leading-5 text-[#c8c2b7]">Scheme results are placeholders until verified data and backend services are connected.</p>
          </div>
        </aside>

        <main className="min-w-0 space-y-6">
          {activePage === 'Matched Schemes' ? (
            <section className="space-y-6">
              <div className="rounded-2xl border border-[#665530] bg-[radial-gradient(ellipse_at_top_right,_#493719_0%,_#17140e_42%,_#151515_78%)] p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[.2em] text-[#d9bb65]">NEXORA OPPORTUNITY MATCHING</p>
                <h1 className="mt-3 font-display text-3xl sm:text-4xl">Matched Schemes</h1>
                <p className={`mt-2 max-w-2xl ${muted}`}>Explore funding opportunities that may fit your business profile. Verified results will appear here when the scheme API is connected.</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {(['All', 'Government', 'Private Bank'] as const).map(type => (
                    <button key={type} type="button" onClick={() => setSchemeType(type)} className={`rounded-full border px-4 py-2 text-sm transition-colors ${schemeType === type ? 'border-[#d4af37] bg-[#d4af37] text-[#080808]' : 'border-[#665530] text-[#f5de9a] hover:bg-[#292315]'}`}>
                      {type === 'Private Bank' ? 'Private Bank Schemes' : `${type} ${type === 'All' ? 'Schemes' : 'Schemes'}`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div className={card}>
                  <p className="text-xs tracking-[.14em] text-[#d9bb65]">TOTAL MATCHES</p>
                  <p className="mt-2 text-2xl font-semibold">—</p>
                  <p className={muted}>Awaiting verified API results</p>
                </div>
                <div className={card}>
                  <p className="text-xs tracking-[.14em] text-[#d9bb65]">GOVERNMENT</p>
                  <p className="mt-2 text-2xl font-semibold">—</p>
                  <p className={muted}>Government entrepreneur schemes</p>
                </div>
                <div className={card}>
                  <p className="text-xs tracking-[.14em] text-[#d9bb65]">PRIVATE BANK</p>
                  <p className="mt-2 text-2xl font-semibold">—</p>
                  <p className={muted}>Private bank finance options</p>
                </div>
              </div>

              <div className={`${card} min-h-64`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold tracking-[.16em] text-[#d9bb65]">{schemeType === 'All' ? 'ALL OPPORTUNITIES' : schemeType.toUpperCase() + ' SCHEMES'}</p>
                    <h2 className="mt-2 font-display text-2xl">Your scheme results</h2>
                  </div>
                  <span className="rounded-full border border-[#665530] px-3 py-1 text-xs text-[#f5de9a]">API not connected</span>
                </div>
                <div className="mt-6 rounded-xl border border-dashed border-[#665530] bg-[#0d0d0d] px-5 py-10 text-center">
                  <div className="mx-auto grid size-12 place-items-center rounded-full border border-[#665530] bg-[#211c12] text-xl text-[#f5de9a]" aria-hidden="true">✦</div>
                  <h3 className="mt-4 text-lg font-semibold">No verified scheme matches yet</h3>
                  <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-[#bdb5a6]">
                    {schemeType === 'Government'
                      ? 'Government scheme results will be listed here after your friend connects the government scheme endpoint.'
                      : schemeType === 'Private Bank'
                        ? 'Private bank scheme results will be listed here after the bank scheme endpoint is connected.'
                        : 'Once the backend is connected, Nexora will show matching government and private bank schemes here, including eligibility, assistance amount, interest, documents and official application links.'}
                  </p>
                  <button type="button" onClick={() => setActivePage('Overview')} className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-[#d4af37] px-5 text-sm font-semibold text-[#080808] hover:bg-[#f5de9a]">
                    Describe your funding need <span className="ml-2">→</span>
                  </button>
                </div>
              </div>
              <p className="text-xs leading-5 text-[#928a7c]">Note: This page does not currently calculate eligibility or display live scheme data. Do not treat placeholders as funding offers.</p>
            </section>
          ) : activePage === 'EMI Calculator' ? (
            <section className="space-y-6">
              <div className="rounded-2xl border border-[#665530] bg-[radial-gradient(ellipse_at_top_right,_#493719_0%,_#17140e_42%,_#151515_78%)] p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[.2em] text-[#d9bb65]">PLAN YOUR BUSINESS FINANCING</p>
                <h1 className="mt-3 font-display text-3xl sm:text-4xl">EMI Calculator</h1>
                <p className={`mt-2 max-w-2xl ${muted}`}>Estimate your monthly loan repayment, total interest and total repayment. Adjust the values to compare scenarios.</p>
              </div>

              <div className="grid gap-6 xl:grid-cols-[1.05fr_.95fr]">
                <div className={`${card} space-y-6`}>
                  <div>
                    <label htmlFor="loan-amount" className="flex items-center justify-between text-sm font-medium"><span>Loan amount</span><span className="text-[#f5de9a]">{formatINR(loanAmount)}</span></label>
                    <input id="loan-amount" type="range" min="10000" max="10000000" step="10000" value={loanAmount} onChange={e => setLoanAmount(Number(e.target.value))} className="mt-4 w-full accent-[#d4af37]" />
                    <div className="mt-2 flex justify-between text-xs text-[#928a7c]"><span>₹10,000</span><span>₹1,00,00,000</span></div>
                    <input aria-label="Enter loan amount in rupees" type="number" min="10000" max="10000000" value={loanAmount} onChange={e => setLoanAmount(Math.min(10000000, Math.max(10000, Number(e.target.value) || 10000)))} className="mt-3 w-full rounded-lg border border-[#51452b] bg-[#0d0d0d] px-4 py-3 text-white outline-none focus:border-[#d4af37]" />
                  </div>
                  <div>
                    <label htmlFor="annual-rate" className="flex items-center justify-between text-sm font-medium"><span>Annual interest rate</span><span className="text-[#f5de9a]">{annualRate.toFixed(1)}%</span></label>
                    <input id="annual-rate" type="range" min="0" max="30" step="0.1" value={annualRate} onChange={e => setAnnualRate(Number(e.target.value))} className="mt-4 w-full accent-[#d4af37]" />
                    <div className="mt-2 flex justify-between text-xs text-[#928a7c]"><span>0%</span><span>30%</span></div>
                    <input aria-label="Enter annual interest rate" type="number" min="0" max="30" step="0.1" value={annualRate} onChange={e => setAnnualRate(Math.min(30, Math.max(0, Number(e.target.value) || 0)))} className="mt-3 w-full rounded-lg border border-[#51452b] bg-[#0d0d0d] px-4 py-3 text-white outline-none focus:border-[#d4af37]" />
                  </div>
                  <div>
                    <label htmlFor="loan-years" className="flex items-center justify-between text-sm font-medium"><span>Loan tenure</span><span className="text-[#f5de9a]">{loanYears} {loanYears === 1 ? 'year' : 'years'}</span></label>
                    <input id="loan-years" type="range" min="1" max="30" step="1" value={loanYears} onChange={e => setLoanYears(Number(e.target.value))} className="mt-4 w-full accent-[#d4af37]" />
                    <div className="mt-2 flex justify-between text-xs text-[#928a7c]"><span>1 year</span><span>30 years</span></div>
                  </div>
                  <button type="button" onClick={() => { setLoanAmount(500000); setAnnualRate(10); setLoanYears(5) }} className="rounded-lg border border-[#665530] px-4 py-2 text-sm text-[#f5de9a] hover:bg-[#292315]">Reset calculator</button>
                </div>

                <div className={`${card} flex flex-col justify-between`}>
                  <div>
                    <p className="text-xs font-semibold tracking-[.16em] text-[#d9bb65]">YOUR ESTIMATED MONTHLY EMI</p>
                    <p className="mt-3 font-display text-4xl text-[#f5de9a] sm:text-5xl">{formatINR(emi)}</p>
                    <p className={`mt-2 ${muted}`}>For {months} monthly instalments</p>
                    <div className="mt-7 space-y-4 border-t border-[#393225] pt-5">
                      <div className="flex items-center justify-between gap-3"><span className={muted}>Principal amount</span><strong>{formatINR(loanAmount)}</strong></div>
                      <div className="flex items-center justify-between gap-3"><span className={muted}>Total interest</span><strong className="text-[#f5de9a]">{formatINR(totalInterest)}</strong></div>
                      <div className="flex items-center justify-between gap-3"><span className={muted}>Total repayment</span><strong>{formatINR(totalPayment)}</strong></div>
                    </div>
                  </div>
                  <div className="mt-7 rounded-xl border border-[#665530] bg-[#211c12] p-4">
                    <div className="mb-3 flex justify-between text-xs text-[#c8c2b7]"><span>Principal</span><span>{loanAmount + totalInterest > 0 ? Math.round(loanAmount / totalPayment * 100) : 0}%</span></div>
                    <div className="flex h-3 overflow-hidden rounded-full bg-[#393225]"><div className="bg-[#d4af37]" style={{ width: `${totalPayment > 0 ? loanAmount / totalPayment * 100 : 0}%` }} /><div className="bg-[#8b6d35]" style={{ width: `${totalPayment > 0 ? Math.max(0, totalInterest / totalPayment * 100) : 0}%` }} /></div>
                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#c8c2b7]"><span>● Principal</span><span className="text-[#d9bb65]">● Interest</span></div>
                  </div>
                </div>
              </div>
              <p className="text-xs leading-5 text-[#928a7c]">Estimate only. Actual EMI may differ based on lender terms, fees, rate type, repayment schedule and other charges. This calculator does not approve or offer a loan.</p>
            </section>
          ) : activePage === 'Nearby Banks' ? (
            <section className="space-y-6">
              <div className="rounded-2xl border border-[#665530] bg-[radial-gradient(ellipse_at_top_right,_#493719_0%,_#17140e_42%,_#151515_78%)] p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[.2em] text-[#d9bb65]">FIND BANKS AROUND YOUR BUSINESS</p>
                <h1 className="mt-3 font-display text-3xl sm:text-4xl">Nearby Banks</h1>
                <p className={`mt-2 max-w-2xl ${muted}`}>Enter any city, area or PIN code to find banks near that location. You can search a location different from your registered business address.</p>
              </div>
              <div className={`${card} space-y-4`}>
                <label htmlFor="bank-location" className="block text-sm font-medium">Enter location manually</label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input id="bank-location" value={bankLocation} onChange={e => setBankLocation(e.target.value)} onKeyDown={e => { if (e.key === 'Enter' && bankLocation.trim()) setBankSearchLocation(bankLocation.trim()) }} placeholder="Example: Anna Nagar, Chennai or 600040" className="min-h-12 flex-1 rounded-lg border border-[#51452b] bg-[#0d0d0d] px-4 text-sm text-white placeholder:text-[#928a7c] outline-none focus:border-[#d4af37]" />
                  <button type="button" disabled={!bankLocation.trim()} onClick={() => setBankSearchLocation(bankLocation.trim())} className="min-h-12 rounded-lg bg-[#d4af37] px-6 text-sm font-semibold text-[#080808] hover:bg-[#f5de9a] disabled:cursor-not-allowed disabled:opacity-40">Search banks</button>
                </div>
                <p className="text-xs leading-5 text-[#928a7c]">Enter a locality, city, district or PIN code. No location permission is required.</p>
              </div>
              {bankSearchLocation ? (
                <div className={`${card} space-y-4`}>
                  <div>
                    <p className="text-xs font-semibold tracking-[.16em] text-[#d9bb65]">LOCATION SEARCH</p>
                    <h2 className="mt-2 font-display text-2xl">Banks near {bankSearchLocation}</h2>
                    <p className={`mt-2 ${muted}`}>Open a live Google Maps search to view nearby bank branches, directions, opening hours and current ratings.</p>
                  </div>
                  <a href={`https://www.google.com/maps/search/banks+near+${encodeURIComponent(bankSearchLocation)}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-lg bg-[#d4af37] px-5 text-sm font-semibold text-[#080808] hover:bg-[#f5de9a]">View nearby banks on Google Maps <span className="ml-2">↗</span></a>
                  <button type="button" onClick={() => { setBankLocation(''); setBankSearchLocation('') }} className="ml-2 min-h-11 rounded-lg border border-[#665530] px-5 text-sm text-[#f5de9a] hover:bg-[#292315]">Clear search</button>
                </div>
              ) : null}
              <p className="text-xs leading-5 text-[#928a7c]">Live bank names, distances and branch details are provided by Google Maps. Direct in-app listings can be enabled later through a Places API integration; Nexora does not display fabricated bank results.</p>
            </section>
          ) : activePage === 'My Profile' ? (
            <section className="space-y-6">
              <div className="rounded-2xl border border-[#665530] bg-[radial-gradient(ellipse_at_top_right,_#493719_0%,_#17140e_42%,_#151515_78%)] p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-[.2em] text-[#d9bb65]">YOUR NEXORA ACCOUNT</p>
                <h1 className="mt-3 font-display text-3xl sm:text-4xl">My Profile</h1>
                <p className={`mt-2 max-w-2xl ${muted}`}>Review and update your personal and business information. These details help Nexora assess relevant entrepreneur schemes.</p>
              </div>
              <form className={`${card} space-y-6`} onSubmit={event => {
                event.preventDefault()
                const values = Object.fromEntries(new FormData(event.currentTarget).entries())
                onSaveProfile(Object.fromEntries(Object.entries(values).map(([key, value]) => [key, String(value)])))
                setProfileMessage('Your profile changes have been saved in this demo session.')
              }}>
                <div>
                  <h2 className="font-display text-2xl">Personal details</h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {[
                      ['fullName', 'Full name', 'text'], ['email', 'Email address', 'email'],
                      ['dateOfBirth', 'Date of birth', 'date'], ['annualFamilyIncome', 'Annual family income', 'text'],
                      ['community', 'Community', 'text'], ['caste', 'Caste', 'text'],
                    ].map(([name, label, type]) => (
                      <label key={name} className="space-y-2 text-sm">
                        <span className="text-[#eee9de]">{label}</span>
                        <input name={name} type={type as 'text' | 'email' | 'date'} defaultValue={profileData[name] ?? ''} className={inputStyle} />
                      </label>
                    ))}
                  </div>
                </div>
                <div className="border-t border-[#393225] pt-6">
                  <h2 className="font-display text-2xl">Business details</h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {[
                      ['businessName', 'Business name'], ['businessType', 'Business type'],
                      ['industry', 'Industry'], ['businessLocation', 'Business location'],
                      ['businessStage', 'Business stage'],
                    ].map(([name, label]) => (
                      <label key={name} className="space-y-2 text-sm">
                        <span className="text-[#eee9de]">{label}</span>
                        <input name={name} defaultValue={profileData[name] ?? ''} className={inputStyle} />
                      </label>
                    ))}
                    <label className="space-y-2 text-sm sm:col-span-2">
                      <span className="text-[#eee9de]">Business description</span>
                      <textarea name="businessDescription" rows={4} defaultValue={profileData.businessDescription ?? ''} className={inputStyle} />
                    </label>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-3 border-t border-[#393225] pt-5">
                  <button type="submit" className="min-h-11 rounded-lg bg-[#d4af37] px-6 text-sm font-semibold text-[#080808] hover:bg-[#f5de9a]">Save changes</button>
                  <button type="button" onClick={() => { setActivePage('Overview'); setProfileMessage('') }} className="min-h-11 rounded-lg border border-[#665530] px-5 text-sm text-[#f5de9a] hover:bg-[#292315]">Back to overview</button>
                  {profileMessage && <p role="status" className="text-sm text-[#f5de9a]">{profileMessage}</p>}
                </div>
                <p className="text-xs leading-5 text-[#928a7c]">Demo mode: changes are held in the current app session only. Connect the backend to securely save profile details to your account.</p>
              </form>
            </section>
          ) : activePage !== 'Overview' ? (
            <section className={`${card} min-h-64`}>
              <p className="text-xs font-semibold tracking-[.16em] text-[#d9bb65]">NEXORA WORKSPACE</p>
              <h1 className="mt-2 font-display text-3xl">{activePage}</h1>
              <p className={`mt-3 ${muted}`}>This section is planned for the next frontend milestone. It is not connected yet.</p>
              <button type="button" onClick={() => setActivePage('Overview')} className="mt-5 rounded-lg bg-[#d4af37] px-5 py-3 text-sm font-semibold text-[#080808] hover:bg-[#f5de9a]">Back to overview</button>
            </section>
          ) : (
            <>
          <section className="rounded-2xl border border-[#665530] bg-[radial-gradient(ellipse_at_top_right,_#493719_0%,_#17140e_42%,_#151515_78%)] p-6 sm:p-8">
            <p className="text-xs font-semibold tracking-[.2em] text-[#d9bb65]">YOUR OPPORTUNITY WORKSPACE</p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl">Welcome, {fullName || 'Entrepreneur'}.</h1>
            <p className={`mt-2 max-w-2xl ${muted}`}>Find financial support that fits your business. Start by describing what you want to build or grow.</p>
            <a href="#scheme-finder" className="mt-5 inline-flex min-h-11 items-center rounded-lg bg-[#d4af37] px-5 text-sm font-semibold text-[#080808] hover:bg-[#f5de9a]">Find matching schemes <span className="ml-2">→</span></a>
          </section>

          <section className="grid gap-4 sm:grid-cols-3">
            <div className={card}>
              <p className="text-xs tracking-[.14em] text-[#d9bb65]">BUSINESS</p>
              <p className="mt-2 text-lg font-semibold">{businessName || 'Not provided'}</p>
              <p className={muted}>Your registered business name</p>
            </div>
            <div className={card}>
              <p className="text-xs tracking-[.14em] text-[#d9bb65]">INDUSTRY</p>
              <p className="mt-2 text-lg font-semibold">{industry || 'Not provided'}</p>
              <p className={muted}>Business sector from your profile</p>
            </div>
            <div className={card}>
              <p className="text-xs tracking-[.14em] text-[#d9bb65]">SCHEME MATCHES</p>
              <p className="mt-2 text-lg font-semibold">Not generated</p>
              <p className={muted}>Connect verified scheme data to calculate matches</p>
            </div>
          </section>

          <section id="scheme-finder" className={`${card} scroll-mt-24`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold tracking-[.18em] text-[#d9bb65]">NEXORA AI</p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl">AI Scheme Finder</h2>
                <p className={`mt-2 ${muted}`}>Describe your business activity, location and how much funding you need.</p>
              </div>
              <span className="rounded-full border border-[#665530] px-3 py-1 text-xs text-[#f5de9a]">Demo interface</span>
            </div>

            <div className="mt-5 max-h-[360px] space-y-3 overflow-y-auto rounded-xl border border-[#393225] bg-[#0d0d0d] p-4" aria-live="polite">
              {chat.map((item, index) => (
                <div key={index} className={`max-w-[90%] rounded-xl px-4 py-3 text-sm leading-6 ${item.role === 'user' ? 'ml-auto bg-[#3a3018] text-[#fff2c4]' : 'border border-[#393225] bg-[#181818] text-[#e7e0d2]'}`}>
                  <p className="mb-1 text-[10px] font-semibold tracking-[.14em] text-[#d9bb65]">{item.role === 'user' ? 'YOU' : 'NEXORA ASSISTANT'}</p>
                  {item.text}
                </div>
              ))}
            </div>

            <form onSubmit={sendMessage} className="mt-4 space-y-3">
              <label htmlFor="schemePrompt" className="block text-sm font-medium text-[#eee9de]">What support does your business need?</label>
              <textarea id="schemePrompt" value={prompt} onChange={event => setPrompt(event.target.value)} rows={3} maxLength={1500} placeholder="Example: I plan to start a millet-processing unit in Madurai and need ₹4 lakh for machinery and working capital." className={`${inputStyle} min-h-24 resize-y py-3`} />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#a6a19a]">Do not enter sensitive personal or banking information.</p>
                <button type="submit" disabled={!prompt.trim()} className="min-h-11 rounded-lg bg-[#d4af37] px-5 text-sm font-semibold text-[#080808] hover:bg-[#f5de9a] disabled:cursor-not-allowed disabled:opacity-50">Send message →</button>
              </div>
            </form>
          </section>

          <section className="grid gap-4 md:grid-cols-2">
            <div className={card}>
              <p className="text-xs font-semibold tracking-[.16em] text-[#d9bb65]">GOVERNMENT SCHEMES</p>
              <h3 className="mt-2 text-lg font-semibold">Verified scheme catalogue</h3>
              <p className={`mt-2 ${muted}`}>Government schemes for entrepreneurs will appear here after the verified dataset is connected.</p>
            </div>
            <div className={card}>
              <p className="text-xs font-semibold tracking-[.16em] text-[#d9bb65]">PRIVATE BANK SCHEMES</p>
              <h3 className="mt-2 text-lg font-semibold">Bank finance options</h3>
              <p className={`mt-2 ${muted}`}>Private bank products and their current terms will appear here after reliable bank data is integrated.</p>
            </div>
          </section>
            </>
          )}
        </main>
      </div>
    </div>
  )
}


// MAIN APP

export default function App() {
  const [view, setView] = useState(currentView)
  const [splash, setSplash] = useState(true)
  const [leaving, setLeaving] = useState(false)
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [registrationStep, setRegistrationStep] = useState<1 | 2>(1)
  const [registrationData, setRegistrationData] = useState<Record<string, FormDataEntryValue>>({})

  const form = useRef<HTMLFormElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)

  const [termsOpen, setTermsOpen] = useState(false)
  const termsDialog = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const fade = window.setTimeout(
      () => setLeaving(true),
      3200
    )

    const end = window.setTimeout(
      () => setSplash(false),
      3650
    )

    const navigate = () => {
      const nextView = currentView()
      setView(nextView)
      if (nextView === 'login' || nextView === 'register') {
        setRegistrationStep(1)
        setRegistrationData({})
      }
      setMessage('')
      setBusy(false)
    }

    window.addEventListener('hashchange', navigate)

    return () => {
      clearTimeout(fade)
      clearTimeout(end)
      window.removeEventListener('hashchange', navigate)
    }
  }, [])

  useEffect(() => {
    if (!splash) heading.current?.focus()
  }, [view, splash])

  useEffect(() => {
    if (termsOpen) {
      termsDialog.current?.showModal()
    } else {
      termsDialog.current?.close()
    }
  }, [termsOpen])

  // FORM SUBMISSION

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const currentData = Object.fromEntries(
      new FormData(event.currentTarget)
    )

    if (view === 'register' && registrationStep === 1) {
      if (currentData.password !== currentData.confirmPassword) {
        setMessage('Passwords do not match.')
        event.currentTarget
          .querySelector<HTMLInputElement>('#confirmPassword')
          ?.focus()
        return
      }

      setRegistrationData(previous => ({ ...previous, ...currentData }))
      setRegistrationStep(2)
      setMessage('')
      return
    }

    const data: Record<string, FormDataEntryValue> =
      view === 'register'
        ? { ...registrationData, ...currentData }
        : currentData

    if (
      view === 'register' &&
      data.password !== data.confirmPassword
    ) {
      setMessage('Passwords do not match.')
      return
    }

    if (!api) {
      if (view === 'register' || view === 'login') {
        setRegistrationData(data)
        location.hash = '#dashboard'
        return
      }
      setMessage('Demo complete: the email passed validation. No reset email was sent.')
      return
    }

    delete data.confirmPassword
    setBusy(true)
    setMessage('')

    try {
      const endpoint = {
        login: 'login',
        register: 'register',
        reset: 'forgot-password',
        terms: '',
        dashboard: '',
      }[view]

      const response = await fetch(`${api}/api/auth/${endpoint}`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          ...(view === 'login'
            ? { rememberMe: data.rememberMe === 'on' }
            : {}),
          ...(view === 'register'
            ? { termsAccepted: data.termsAccepted === 'on' }
            : {}),
        }),
      })

      if (!response.ok) throw new Error()

      if (view === 'register' || view === 'login') {
        setRegistrationData(data)
        location.hash = '#dashboard'
      } else {
        setMessage('If an account exists for this address, you’ll receive reset instructions.')
      }
    } catch {
      setMessage('We couldn’t complete your request. Check your details and try again.')
    } finally {
      setBusy(false)
    }
  }

  function backToPersonalDetails() {
    if (form.current) {
      const currentData = Object.fromEntries(new FormData(form.current))
      setRegistrationData(previous => ({ ...previous, ...currentData }))
    }
    setRegistrationStep(1)
    setMessage('')
  }


  const register = view === 'register'

  const action =
    'min-h-12 w-full rounded-lg bg-[#d4af37] px-4 text-sm font-semibold text-[#080808] transition-colors hover:bg-[#f5de9a] disabled:cursor-wait disabled:opacity-70'

  const link =
    'inline-flex min-h-11 items-center font-semibold text-[#f5de9a] hover:underline'

  return (
    <>
      <div inert={splash}>
        {view === 'dashboard' ? (
          <Dashboard
            fullName={String(registrationData.fullName ?? '')}
            industry={String(registrationData.industry ?? '')}
            businessName={String(registrationData.businessName ?? '')}
            profileData={Object.fromEntries(Object.entries(registrationData).map(([key, value]) => [key, String(value)]))}
            onSaveProfile={data => setRegistrationData(previous => ({ ...previous, ...data }))}
            onLogout={() => { location.hash = '#login' }}
          />
        ) : <Frame>
          <section
            className={`w-full rounded-2xl border border-[#393225] bg-[#151515] p-6 shadow-[0_24px_80px_#0008] sm:p-9 ${
              register ? 'max-w-3xl' : 'max-w-[460px]'
            }`}
          >
            <div className="mb-7">
              <p className="mb-3 flex items-center gap-2 text-xs font-semibold tracking-[.2em] text-[#f5de9a]">
                <span className="h-1.5 w-1.5 rotate-45 bg-[#d4af37]" />
                NEXORA ACCESS
              </p>

              <h2
                ref={heading}
                tabIndex={-1}
                className="font-display text-4xl leading-tight tracking-tight"
              >
                {register
                  ? 'Create Your Nexora Account'
                  : view === 'reset'
                    ? 'Reset your password'
                    : view === 'terms'
                      ? 'Terms & Conditions'
                      : 'Welcome back'}
              </h2>

              <p className="mt-2 text-sm leading-6 text-[#c8c2b7]">
                {register
                  ? 'Tell us about yourself to get started.'
                  : view === 'reset'
                    ? 'Enter the email address associated with your account.'
                    : view === 'terms'
                      ? 'Nexora’s terms have not been published yet.'
                      : 'Sign in to continue to your Nexora account.'}
              </p>
            </div>

            {register && (
              <div className="mb-6">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold tracking-[.12em] text-[#d9bb65]">
                  <span>STEP {registrationStep} OF 2</span>
                  <span>{registrationStep === 1 ? 'PERSONAL DETAILS' : 'BUSINESS DETAILS'}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-full bg-[#38342a]">
                  <div className={`h-full rounded-full bg-[#d4af37] transition-all duration-300 ${registrationStep === 1 ? 'w-1/2' : 'w-full'}`} />
                </div>
              </div>
            )}

            {!api && view !== 'terms' && (
              <div className="mb-5 rounded-lg border border-[#665530] bg-[#211c12] px-4 pt-3 text-sm text-[#f5de9a]">
                <p>
                  <strong>Frontend demo.</strong> Use sample details,
                  not real credentials. Nothing is sent or saved.
                </p>

                <button
                  type="button"
                  className={link}
                  onClick={() => {
                    if (!form.current) return

                    for (const [name, value] of Object.entries(sample)) {
                      const field =
                        form.current.elements.namedItem(name)

                      if (
                        field instanceof HTMLInputElement ||
                        field instanceof HTMLSelectElement
                      ) {
                        field.value = value
                      }
                    }

                    setMessage(
                      'Sample details filled in. Review the form and continue to test validation.'
                    )
                  }}
                >
                  Fill with sample details
                </button>
              </div>
            )}

            {view !== 'terms' && (
              <form
                ref={form}
                key={view}
                onSubmit={submit}
                className="space-y-4"
              >
                <div
                  className={`grid gap-4 ${
                    register ? 'sm:grid-cols-2' : ''
                  }`}
                >
                  {register && registrationStep === 1 && (
                    <Field
                      name="fullName"
                      label="Full Name"
                      placeholder="Your full name"
                      autoComplete="name"
                      defaultValue={String(registrationData.fullName ?? '')}
                    />
                  )}

                  {(view !== 'register' || registrationStep === 1) && (
                    <Field
                      name="email"
                      label="Email Address"
                      type="email"
                      placeholder="you@example.com"
                      autoComplete="email"
                    />
                  )}

                  {(view !== 'register' || registrationStep === 1) &&
                    view !== 'reset' && (
                      <Field
                        name="password"
                        label="Password"
                        type="password"
                        placeholder={register ? 'At least 8 characters' : 'Enter your password'}
                        autoComplete={register ? 'new-password' : 'current-password'}
                        defaultValue={String(registrationData.password ?? '')}
                      />
                    )}

                  {register && registrationStep === 1 && (
                    <>
                      <Field
                        name="confirmPassword"
                        label="Confirm Password"
                        type="password"
                        placeholder="Repeat your password"
                        autoComplete="new-password"
                        defaultValue={String(registrationData.confirmPassword ?? '')}
                      />
                      <Field
                        name="dateOfBirth"
                        label="Date of Birth"
                        type="date"
                        autoComplete="bday"
                        defaultValue={String(registrationData.dateOfBirth ?? '')}
                      />
                      <Field
                        name="community"
                        label="Community"
                        options={['General', 'Minority community', 'Other', 'Prefer not to say']}
                        defaultValue={String(registrationData.community ?? '')}
                      />
                      <Field
                        name="caste"
                        label="Caste"
                        options={['General', 'OBC', 'SC', 'ST', 'Other', 'Prefer not to say']}
                        defaultValue={String(registrationData.caste ?? '')}
                      />
                      <Field
                        name="annualFamilyIncome"
                        label="Annual Family Income"
                        options={['Below ₹2.5 lakh', '₹2.5–5 lakh', '₹5–10 lakh', 'Above ₹10 lakh', 'Prefer not to say']}
                        defaultValue={String(registrationData.annualFamilyIncome ?? '')}
                      />
                    </>
                  )}

                  {register && registrationStep === 2 && (
                    <>
                      <Field
                        name="businessName"
                        label="Business Name"
                        placeholder="Enter your business name"
                        defaultValue={String(registrationData.businessName ?? '')}
                      />
                      <Field
                        name="businessType"
                        label="Business Type"
                        options={['Sole proprietorship', 'Partnership', 'Private Limited Company', 'LLP', 'Other', 'Not registered yet']}
                        defaultValue={String(registrationData.businessType ?? '')}
                      />
                      <Field
                        name="industry"
                        label="Industry"
                        options={['Agriculture and food processing', 'Manufacturing', 'Retail and trading', 'Technology', 'Healthcare', 'Education', 'Tourism and hospitality', 'Services', 'Other']}
                        defaultValue={String(registrationData.industry ?? '')}
                      />
                      <Field
                        name="businessLocation"
                        label="Business Location"
                        placeholder="City, District, State"
                        defaultValue={String(registrationData.businessLocation ?? '')}
                      />
                      <Field
                        name="businessStage"
                        label="Business Stage"
                        options={['Planning to start', 'Starting soon', 'Already operating', 'Expanding an existing business']}
                        defaultValue={String(registrationData.businessStage ?? '')}
                      />
                      <div className="min-w-0 space-y-2 sm:col-span-2">
                        <label htmlFor="businessDescription" className="block text-sm font-medium text-[#eee9de]">
                          Brief Business Description
                        </label>
                        <textarea
                          id="businessDescription"
                          name="businessDescription"
                          required
                          rows={3}
                          defaultValue={String(registrationData.businessDescription ?? '')}
                          placeholder="Describe your business or the business you plan to start."
                          className={`${inputStyle} min-h-24 resize-y py-3`}
                        />
                      </div>
                    </>
                  )}
                </div>

                {view === 'login' && (
                  <div className="flex flex-wrap items-center justify-between gap-x-4 text-sm">
                    <label className="flex min-h-11 items-center gap-2">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        className="size-4 accent-[#d4af37]"
                      />
                      Remember me
                    </label>

                    <a className={link} href="#reset">
                      Forgot password?
                    </a>
                  </div>
                )}

                {register && registrationStep === 2 && (
                  <div className="flex flex-wrap items-center gap-x-1 text-sm">
                    <label className="flex min-h-11 items-center gap-2">
                      <input
                        required
                        type="checkbox"
                        name="termsAccepted"
                        className="size-4 accent-[#d4af37]"
                      />
                      I agree to the
                    </label>

                    <button
                      type="button"
                      className={link}
                      onClick={() => setTermsOpen(true)}
                    >
                      Terms &amp; Conditions
                    </button>
                  </div>
                )}

                <div className={register && registrationStep === 2 ? 'grid grid-cols-2 gap-3' : ''}>
                  {register && registrationStep === 2 && (
                    <button
                      type="button"
                      onClick={backToPersonalDetails}
                      className="min-h-12 w-full rounded-lg border border-[#665530] px-4 text-sm font-semibold text-[#f5de9a] transition-colors hover:bg-[#242016]"
                    >
                      ← Back
                    </button>
                  )}
                  <button disabled={busy} className={action} type="submit">
                    {busy
                      ? 'Please wait…'
                      : register
                        ? registrationStep === 1
                          ? 'Continue to business details'
                          : 'Create account'
                        : view === 'reset'
                          ? 'Send reset instructions'
                          : 'Sign in'}
                    <span aria-hidden="true" className="ml-2">→</span>
                  </button>
                </div>
              </form>
            )}

            {view === 'login' && (
              <>
                <div className="my-5 flex items-center gap-3 text-sm text-[#c8c2b7]">
                  <span className="h-px flex-1 bg-[#393225]" />
                  or continue with
                  <span className="h-px flex-1 bg-[#393225]" />
                </div>

                <button
                  className="flex min-h-12 w-full items-center justify-center gap-3 rounded-lg border border-[#484032] text-sm font-medium transition-colors hover:bg-[#22201a]"
                  onClick={() =>
                    api
                      ? location.assign(
                          `${api}/oauth2/authorization/google`
                        )
                      : setMessage(
                          'Google Sign-In requires a connected Nexora authentication service.'
                        )
                  }
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 48 48"
                    className="size-[18px]"
                  >
                    <path
                      fill="#4285f4"
                      d="M43 24c0-1.4-.1-2.7-.4-4H24v8h10.7a9 9 0 0 1-4 6v5h6.5C41 35.5 43 30.3 43 24Z"
                    />
                    <path
                      fill="#34a853"
                      d="M24 44c5.4 0 10-1.8 13.2-5l-6.5-5c-1.8 1.2-4 2-6.7 2-5.2 0-9.6-3.5-11.2-8.2H6.1v5.1A20 20 0 0 0 24 44Z"
                    />
                    <path
                      fill="#fbbc05"
                      d="M12.8 27.8a12 12 0 0 1 0-7.6v-5.1H6.1a20 20 0 0 0 0 17.8Z"
                    />
                    <path
                      fill="#ea4335"
                      d="M24 12c3 0 5.6 1 7.7 3l5.7-5.6A19.2 19.2 0 0 0 24 4 20 20 0 0 0 6.1 15.1l6.7 5.1A12 12 0 0 1 24 12Z"
                    />
                  </svg>

                  Continue with Google
                </button>
              </>
            )}

            {message && (
              <p
                role="status"
                className="mt-4 rounded-lg border border-[#665530] bg-[#211c12] p-3 text-sm text-[#f5de9a]"
              >
                {message}
              </p>
            )}

            <div className="mt-4 text-center text-sm text-[#c8c2b7]">
              {view === 'login' ? (
                <>
                  New to Nexora?{' '}
                  <a href="#register" className={link}>
                    Create an account
                  </a>
                </>
              ) : (
                <a href="#login" className={link}>
                  Back to sign in
                </a>
              )}
            </div>
          </section>
        </Frame>}

        <dialog
          ref={termsDialog}
          onClose={() => setTermsOpen(false)}
          className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-xl border border-[#665530] bg-[#151515] p-6 text-white backdrop:bg-black/75"
          aria-labelledby="terms-title"
        >
          <h2
            id="terms-title"
            className="font-display text-3xl"
          >
            Terms &amp; Conditions
          </h2>

          <p className="my-4 text-sm text-[#c8c2b7]">
            Nexora’s terms have not been published yet.
          </p>

          <button
            className={action}
            onClick={() => setTermsOpen(false)}
          >
            Close
          </button>
        </dialog>
      </div>

      {splash && (
        <div
          role="status"
          className={`fixed inset-0 z-50 grid place-items-center bg-black px-5 transition-opacity duration-[450ms] ${
            leaving ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div>
            <Brand large />

            <div
              aria-hidden="true"
              className="mx-auto mt-9 h-px w-24 origin-left animate-[reveal_3.2s_ease-out_both] bg-[#d4af37]"
            />
          </div>
        </div>
      )}
    </>
  )
}