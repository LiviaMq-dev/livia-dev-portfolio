import type { CSSProperties } from 'react'
import { GraduationCap } from 'lucide-react'
import { SiClaude, SiGit, SiHtml5, SiJavascript, SiN8N, SiPython } from 'react-icons/si'
import { portfolio } from '../data/portfolio'
import { useI18n } from '../i18n/I18nProvider'

// Ícones das tecnologias flutuando em volta do título (posição em % da hero).
// x/y: telas largas; mx/my: telas menores, empurrados para as bordas para não cobrir o texto.
const tiles = [
  { Icon: SiHtml5, color: '#e34f26', x: 24, y: 17, mx: 6, my: 7, d: 7 },
  { Icon: SiJavascript, color: '#f7df1e', x: 73, y: 15, mx: 88, my: 5, d: 8.5 },
  { Icon: SiPython, color: '#4c9ccc', x: 4, y: 46, mx: 2, my: 40, d: 9 },
  { Icon: SiClaude, color: '#d97757', x: 93, y: 44, mx: 91, my: 36, d: 7.5 },
  { Icon: SiGit, color: '#f03c2e', x: 27, y: 86, mx: 5, my: 88, d: 8 },
  { Icon: SiN8N, color: '#ff91ac', x: 71, y: 88, mx: 89, my: 90, d: 9.5 },
]
const sparkles = [
  { x: 33, y: 22, s: 18, d: 3.2 }, { x: 66, y: 27, s: 12, d: 4.1 }, { x: 14, y: 30, s: 10, d: 3.6 },
  { x: 86, y: 70, s: 16, d: 3.9 }, { x: 37, y: 78, s: 10, d: 4.4 }, { x: 81, y: 84, s: 13, d: 3.4 },
]

function Sparkle({ size }: { size: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24"><path d="M12 0c.6 6.4 5.6 11.4 12 12-6.4.6-11.4 5.6-12 12-.6-6.4-5.6-11.4-12-12C6.4 11.4 11.4 6.4 12 0Z" fill="currentColor" /></svg>
}

// Camada decorativa da hero: cartões de vidro com dados reais do portfólio, ícones e brilhos.
// Repete informações que já estão nas seções, por isso fica oculta para leitores de tela.
export function HeroFloats() {
  const { t, l } = useI18n()
  const study = portfolio.education.find(item => !item.done) ?? portfolio.education[0]
  const studyLabel = study.done ? t('hero.graduated') : t('hero.studying')

  return <div className="hero-floats" aria-hidden="true">
    <div className="float-card float-card--study" style={{ '--r': '3deg', '--d': '9s' } as CSSProperties}>
      <span className="float-card__icon"><GraduationCap size={16} /></span>
      <div>
        <span className="float-card__label">{studyLabel}</span>
        <strong>{l(study.program)}</strong>
        <small>{l(study.status)}</small>
      </div>
    </div>

    <div className="float-card float-card--code" style={{ '--r': '-3deg', '--d': '8.5s' } as CSSProperties}>
      <code>
        <span className="tk-k">const</span> <span className="tk-v">livia</span> = {'{'}<br />
        &nbsp;&nbsp;<span className="tk-p">focus</span>: <span className="tk-s">'web + AI'</span>,<br />
        &nbsp;&nbsp;<span className="tk-p">learning</span>: <span className="tk-b">true</span><br />
        {'}'}
      </code>
    </div>

    {tiles.map(({ Icon, color, x, y, mx, my, d }, index) => <span key={index} className="float-tile" style={{ '--x': `${x}%`, '--y': `${y}%`, '--mx': `${mx}%`, '--my': `${my}%`, '--d': `${d}s`, '--c': color } as CSSProperties}><Icon /></span>)}
    {sparkles.map(({ x, y, s, d }, index) => <span key={index} className="float-sparkle" style={{ left: `${x}%`, top: `${y}%`, '--d': `${d}s` } as CSSProperties}><Sparkle size={s} /></span>)}
  </div>
}
