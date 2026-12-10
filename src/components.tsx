import { useId, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { faqs, navigation } from './content'
import { glossary, type GlossaryTermKey } from './glossary'

export type Language = 'EN' | 'BG' | 'DE'

export function BookingArrow() {
  return <svg aria-hidden="true" className="booking-arrow" fill="none" viewBox="0 0 20 20"><path d="M5 15 15 5M6 5h9v9" /></svg>
}

export function ArticleDate({ date, language = 'EN' }: { date: string; language?: Language }) {
  const locale = language === 'BG' ? 'bg-BG' : 'en-GB'
  const publishedLabel = language === 'BG' ? 'Публикувана на' : 'Published'
  const formattedDate = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${date}T00:00:00Z`))

  return <p className="article-date"><span>{publishedLabel}</span> <time dateTime={date}>{formattedDate}</time></p>
}

export function GlossaryTerm({ children, language, term }: { children: React.ReactNode; language: 'EN' | 'BG'; term: GlossaryTermKey }) {
  const [isOpen, setIsOpen] = useState(false)
  const tooltipId = useId()
  const definition = glossary[term][language === 'BG' ? 'bg' : 'en']

  return (
    <span className="glossary-term-wrap">
      <button
        aria-controls={isOpen ? tooltipId : undefined}
        aria-expanded={isOpen}
        aria-label={`${children} — ${language === 'BG' ? 'пояснение' : 'definition'}`}
        aria-describedby={isOpen ? tooltipId : undefined}
        className="glossary-term"
        onClick={() => setIsOpen((open) => !open)}
        onKeyDown={(event) => {
          if (event.key === 'Escape') setIsOpen(false)
        }}
        type="button"
      >
        {children}
      </button>
      {isOpen && <span className="glossary-popover" id={tooltipId} role="tooltip">{definition}</span>}
    </span>
  )
}

export function LanguageSelector({ value, onChange }: { value: Language; onChange: (language: Language) => void }) {
  return (
    <div className="language-switch" aria-label="Choose language">
      {(['EN', 'BG'] as const).map((language, index) => (
        <span className="language-option" key={language}>
          {index > 0 && <span aria-hidden="true" className="language-slash">/</span>}
          <button
            aria-current={value === language ? 'true' : undefined}
            aria-label={`${language}${language === 'EN' ? ', English' : language === 'BG' ? ', Bulgarian' : ', German'}`}
            className={value === language ? 'language-active' : ''}
            onClick={() => onChange(language)}
            type="button"
          >
            {language}
          </button>
        </span>
      ))}
    </div>
  )
}

export function Header({ language, onLanguageChange }: { language: Language; onLanguageChange: (language: Language) => void }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link aria-label={language === 'BG' ? 'Психологически проективен коучинг — начало' : 'Psychological Projective Coaching home'} className="brand" onClick={() => setMenuOpen(false)} to="/">
          <img alt="" aria-hidden="true" className="brand-mark" src="/images/reflection-wheel.png" />
          <span className="brand-copy">
            <span className="brand-name">{language === 'BG' ? <>Психологически<br />проективен коучинг</> : <>Psychological<br />Projective Coaching</>}</span>
            <span className="brand-tagline">{language === 'BG' ? 'ПРОСТРАНСТВО ЗА ПРОЗРЕНИЯ И РАЗВИТИЕ' : 'A SPACE FOR INSIGHT AND GROWTH'}</span>
          </span>
        </Link>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span /><span />
        </button>
        <div className={`header-controls${menuOpen ? ' menu-open' : ''}`}>
          <nav aria-label="Main navigation" className="main-nav">
            {navigation.map(({ label, path }, index) => (
              <NavLink
                end={path === '/'}
                key={path}
                onClick={() => setMenuOpen(false)}
                to={path}
              >
                {language === 'BG' ? ['Начало', 'Как протича', 'Услуги', 'Методът', 'За мен', 'Блог', 'Въпроси'][index] : label}
              </NavLink>
            ))}
          </nav>
          <Link aria-current={location.pathname === '/book-a-session' ? 'page' : undefined} className={`button button-primary header-book${location.pathname === '/book-a-session' ? ' booking-active' : ''}`} onClick={() => setMenuOpen(false)} to="/book-a-session">
            {language === 'BG' ? 'Запазете сесия' : 'Book a session'} <BookingArrow />
          </Link>
          <LanguageSelector onChange={onLanguageChange} value={language} />
        </div>
      </div>
      {language !== 'EN' && <span className="sr-only">{language === 'BG' ? 'Избран е български език.' : 'The German language placeholder is selected.'}</span>}
      <span className="sr-only" key={location.pathname}>{navigation.find((item) => item.path === location.pathname)?.label ?? 'Page'}</span>
    </header>
  )
}

export function Footer({ language = 'EN' }: { language?: Language }) {
  const bg = language === 'BG'
  const footerNavigationLabels: Record<string, string> = {
    '/how-it-works': 'Как протича',
    '/services': 'Услуги',
    '/the-method': 'Методът',
    '/about': 'За мен',
    '/blog': 'Блог',
    '/faq': 'Въпроси',
  }
  const scrollToTop = () => window.scrollTo(0, 0)

  return (
    <footer className="site-footer">
      <div className="footer-main wrap">
        <div>
          <Link className="footer-brand" onClick={scrollToTop} to="/">{bg ? <>Психологически<br />проективен коучинг</> : <>Psychological<br />Projective Coaching</>}</Link>
          <p>{bg ? <>Психология в основата.<br />Символика като вдъхновение.<br />Разговорът като път към нови перспективи.</> : <>Grounded in psychology.<br />Inspired by symbolism. Guided by conversation.</>}</p>
        </div>
        <div className="footer-links">
          <span className="eyebrow">{bg ? 'Разгледайте' : 'Explore'}</span>
          {navigation.slice(1).map(({ label, path }) => <Link key={path} onClick={scrollToTop} to={path}>{bg ? footerNavigationLabels[path] : label}</Link>)}
        </div>
        <div className="footer-note">
          <span className="eyebrow">{bg ? 'Пространство за пауза' : 'A space to pause'}</span>
          <p>{bg ? <>Различна гледна точка.<br />Разговор, за който си струва да отделите време.</> : <>A different perspective.<br />A conversation worth making space for.</>}</p>
          <Link className="text-link" onClick={scrollToTop} to="/book-a-session">{bg ? 'Запазете сесия' : 'Book a session'} <BookingArrow /></Link>
        </div>
      </div>
      <div className="footer-bottom wrap"><span>© 2026 Psychological Projective Coaching</span><span>{bg ? 'Онлайн · Индивидуално · Размисъл, не предсказание' : 'Online · One-to-one · Reflection, not prediction'}</span></div>
    </footer>
  )
}

export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span aria-hidden="true" />{children}</div>
}

export function PageHero({ eyebrow, title, description, className = '' }: { eyebrow: string; title: string; description?: string; className?: string }) {
  return (
    <section className={`page-hero${className ? ` ${className}` : ''}`}>
      <div className="wrap page-hero-inner">
        <SectionLabel>{eyebrow}</SectionLabel>
        <h1>{title}</h1>
        {description && <p className="page-intro">{description}</p>}
      </div>
    </section>
  )
}

export function NumberedSteps({ items }: { items: { number: string; title: string; text: string }[] }) {
  return (
    <div className="steps-list">
      {items.map((step) => (
        <article className="step-row" key={step.number}>
          <span className="step-number">{step.number}</span>
          <div><h3>{step.title}</h3><p>{step.text}</p></div>
        </article>
      ))}
    </div>
  )
}

export function ServiceIcon({ name }: { name: 'clock' | 'calendar' | 'laptop' | 'lock' | 'leaf' }) {
  return (
    <svg aria-hidden="true" className={`service-icon service-icon-${name}`} fill="none" viewBox="0 0 32 32">
      {name === 'clock' && <><circle cx="16" cy="16" r="11" /><path d="M16 9v7l5 3" /></>}
      {name === 'calendar' && <><rect x="5" y="7" width="22" height="21" rx="2" /><path d="M10 4v6M22 4v6M5 13h22" /></>}
      {name === 'laptop' && <><rect x="7" y="5" width="18" height="17" rx="1" /><path d="M3 26h26l-2-4H5l-2 4Z" /></>}
      {name === 'lock' && <><rect x="6" y="14" width="20" height="15" rx="2" /><path d="M10 14V9a6 6 0 0 1 12 0v5M16 20v3" /><circle cx="16" cy="20" r="1" /></>}
      {name === 'leaf' && <><path d="M27 5C14 5 6 9 6 18a8 8 0 0 0 8 8c9 0 13-8 13-21Z" /><path d="M4 29c4-8 9-13 18-18" /></>}
    </svg>
  )
}

export function ServiceBanner({ language = 'EN' }: { language?: Language }) {
  const isBulgarian = language === 'BG'
  return (
    <section className="service-banner">
      <div className="wrap service-banner-content">
        <SectionLabel>{isBulgarian ? 'КАКВО ПРЕДЛАГАМ' : 'WHAT I OFFER'}</SectionLabel>
        <h1>{isBulgarian ? 'Индивидуална онлайн коучинг сесия' : 'Individual online coaching session'}</h1>
        <p>{isBulgarian
          ? 'Донесете ситуация, решение, повтарящ се модел или въпрос за себе си. Заедно изясняваме най-важното, използваме образите на таро като отправна точка, когато са полезни, и свързваме прозренията с ежедневието ви. Не е необходимо да вярвате в таро.'
          : 'Bring a situation, decision, recurring pattern, or question about yourself. Together, we clarify what matters most, use tarot images as prompts where helpful, and connect what emerges to your everyday life. You do not need to believe in tarot.'}</p>
      </div>
    </section>
  )
}

export function ServiceCard({ language = 'EN' }: { language?: Language }) {
  const isBulgarian = language === 'BG'
  return (
    <div className="service-card">
      <h1>{isBulgarian ? 'Изберете своята сесия' : 'Choose your session'}</h1>
      <div className="service-session-layout">
        <article className="service-session-option service-session-option-primary">
          <div className="service-session-heading">
            <ServiceIcon name="clock" />
            <div><h2>{isBulgarian ? 'Първа сесия' : 'First session'}</h2><p>{isBulgarian ? '60 минути · за нови клиенти' : '60 minutes · for new clients'}</p></div>
            <strong>{isBulgarian ? '65 €' : '€65'}</strong>
          </div>
          <BookingButton className="service-session-button">{isBulgarian ? 'Запазете първа сесия' : 'Book first session'}</BookingButton>
        </article>
        <article className="service-session-option">
          <div className="service-session-heading">
            <ServiceIcon name="clock" />
            <div><h2>{isBulgarian ? 'Последваща сесия' : 'Follow-up session'}</h2><p>{isBulgarian ? '45 минути · за настоящи клиенти' : '45 minutes · for returning clients'}</p></div>
            <strong>{isBulgarian ? '50 €' : '€50'}</strong>
          </div>
          <BookingButton className="service-session-button service-session-button-outline">{isBulgarian ? 'Запазете последваща сесия' : 'Book follow-up session'}</BookingButton>
        </article>
        <aside className="service-session-note">
          <ServiceIcon name="calendar" />
          <h2>{isBulgarian ? 'Онлайн, индивидуално' : 'Online, one-to-one'}</h2>
          <p>{isBulgarian ? 'Без пакет и обвързване.' : 'No package or commitment.'}</p>
        </aside>
      </div>
      <div className="service-benefits">
        <article><ServiceIcon name="laptop" /><div><h2>{isBulgarian ? 'Удобно онлайн' : 'Convenient online'}</h2><p>{isBulgarian ? 'От всяко място, където се чувствате добре.' : 'Join from wherever you feel comfortable.'}</p></div></article>
        <article><ServiceIcon name="lock" /><div><h2>{isBulgarian ? 'Сигурна и уважителна среда' : 'A safe, respectful space'}</h2><p>{isBulgarian ? 'Без осъждане, без прогнози за бъдещето.' : 'No judgement and no predictions.'}</p></div></article>
        <article><ServiceIcon name="leaf" /><div><h2>{isBulgarian ? 'Фокус върху вас' : 'Focused on you'}</h2><p>{isBulgarian ? 'Яснота, нова перспектива и конкретни стъпки.' : 'Clarity, fresh perspectives, and practical steps.'}</p></div></article>
      </div>
    </div>
  )
}

export function BookingButton({ children = 'Book a session', className = '' }: { children?: React.ReactNode; className?: string }) {
  return <Link className={`button button-primary${className ? ` ${className}` : ''}`} to="/book-a-session">{children}<BookingArrow /></Link>
}

export function SetmoreBookingPanel({ language = 'EN' }: { language?: Language }) {
  const isBulgarian = language === 'BG'
  return (
    <div aria-label={isBulgarian ? 'Записване на сесия чрез Setmore' : 'Book a session through Setmore'} className="booking-panel" role="group">
      <p className="booking-notice">{isBulgarian ? 'Изберете удобно време и завършете записването си чрез Setmore.' : 'Choose an available time and complete your booking through Setmore.'}</p>
      <div className="booking-actions">
        <a className="button button-primary booking-submit" href="https://projectivepractice.setmore.com/services/36d7d03d-6dc7-47fd-8cb0-b627526ac5df" rel="noopener noreferrer" target="_blank">
          {isBulgarian ? 'Запазете своята сесия' : 'Book Your Session'} <BookingArrow />
        </a>
        <a aria-label={isBulgarian ? 'Сканирайте QR кода, за да запазите сесия в Setmore' : 'Scan the QR code to book your session with Setmore'} className="booking-qr-link" href="https://projectivepractice.setmore.com/services/36d7d03d-6dc7-47fd-8cb0-b627526ac5df" rel="noopener noreferrer" target="_blank">
          <img alt="" className="booking-qr" src="/images/45mqr-code.png" />
          <span>{isBulgarian ? 'Сканирайте за записване' : 'Scan to book'}</span>
        </a>
      </div>
      <p className="booking-availability">{isBulgarian ? 'Понеделник и събота, от 10:00 до 17:00 ч. (EET - Sofia). Първата сесия продължава 60 минути, а всяка последваща — 45 минути. Ако се намирате в друга часова зона, моля, имайте предвид, че посочените часове в букинг страницата са по централноевропейско време.' : 'Available Mondays and Saturdays, 09:00–16:00 CET/CEST (Europe/Zurich). The first session lasts 60 minutes; follow-up sessions last 45 minutes. If you are in another time zone, please note that these are Central European local times and adjust for daylight saving changes.'}</p>
    </div>
  )
}

export function BookingCTA() {
  return (
    <section className="booking-cta">
      <div className="wrap booking-cta-inner">
        <div><SectionLabel>A CONVERSATION WORTH MAKING SPACE FOR</SectionLabel><h2>A space to pause and explore.</h2><p>You do not need a perfectly formulated question. We can find the focus together.</p></div>
        <div className="booking-cta-action"><BookingButton /><span>Online · one-to-one</span></div>
      </div>
    </section>
  )
}

export function FAQAccordion({ limit, language = 'EN' }: { limit?: number; language?: Language }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const idPrefix = useId()
  const bgFaqs = [
    { question: 'Какво представлява психологическият проективен коучинг?', answer: 'Това е коучинг разговор с психологическа основа, който използва символни образи като отправна точка за размисъл. Изследваме преживяванията ви заедно; вие решавате какво има смисъл и как да постъпите.' },
    { question: 'Това гледане на таро ли е?', answer: 'Не в традиционния смисъл. Таро се използва като символно и проективно средство, а не като източник на обективни отговори. Картите ни дават тема, която да забележим, поставим под въпрос и изследваме заедно.' },
    { question: 'Трябва ли да вярвам в таро?', answer: 'Не. Не е необходимо да вярвате в таро или да знаете нещо за картите. Те предлагат образи за размисъл. Началото са вашите реакции и асоциации, а не предварително зададено тълкуване.' },
    { question: 'Как използваме таро в коучинг сесия?', answer: 'Започваме с вашата ситуация, след което използваме избрани образи като покана за размисъл. Разглеждаме какво забелязвате, какви въпроси възникват и как тези гледни точки се свързват с ежедневието.' },
    { question: 'Можете ли да ми кажете какво ще се случи в бъдеще?', answer: 'Не. Сесиите не предсказват бъдещето и не ви казват какво да правите. Те дават пространство да обмислите ситуацията и възможните начини да реагирате.' },
  ]
  const items = (language === 'BG' ? bgFaqs : faqs).slice(0, limit || faqs.length)

  return (
    <div className="faq-list">
      {items.map(({ question, answer }, index) => {
        const panelId = `${idPrefix}-panel-${index}`
        const isOpen = openIndex === index
        return (
          <article className={`faq-item${isOpen ? ' faq-open' : ''}`} key={question}>
            <h3><button aria-controls={panelId} aria-expanded={isOpen} onClick={() => setOpenIndex(isOpen ? null : index)} type="button">{question}<span aria-hidden="true">{isOpen ? '−' : '+'}</span></button></h3>
            <div className="faq-answer" hidden={!isOpen} id={panelId}><p>{answer}</p></div>
          </article>
        )
      })}
    </div>
  )
}

export function InternalLink({ to, children }: { to: string; children: React.ReactNode }) {
  return <Link className="text-link" to={to}>{children}<span aria-hidden="true">↗</span></Link>
}
