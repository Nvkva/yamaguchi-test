import { useEffect, useRef, useState } from 'react'
import heroProduct from './assets/yamaguchi/фен моб 1.png'
import dryerPhoto from './assets/yamaguchi/image (1).png'
import stylerPhoto from './assets/yamaguchi/image (2).png'
import lightModel from './assets/yamaguchi/-----------------25-30---------------------------- (2).png'
import motorVisual from './assets/yamaguchi/image 41.png'
import dryerProduct from './assets/yamaguchi/Mask group.png'
import storyOne from './assets/yamaguchi/image (3).png'
import storyTwo from './assets/yamaguchi/image (4).png'
import storyThree from './assets/yamaguchi/image (5).png'
import storyFour from './assets/yamaguchi/image (6).png'
import storyFive from './assets/yamaguchi/image (7).png'
import storySix from './assets/yamaguchi/image 31.png'
import iconProgramsActive from './assets/yamaguchi/Frame 87612327.png'
import iconPrograms from './assets/yamaguchi/Frame 87612328.png'
import iconFeatherActive from './assets/yamaguchi/Group 87612052.png'
import iconMotorActive from './assets/yamaguchi/Group 87612054.png'
import iconMotor from './assets/yamaguchi/Group 87612055.png'
import iconFeather from './assets/yamaguchi/Group 87612056.png'
import iconDryer from './assets/yamaguchi/hairdryer-1.png'
import iconDryerActive from './assets/yamaguchi/hairdryer.png'
import './App.css'

type SlideMeta = {
  id: string
  navLabel: string
  shortLabel: string
  icon: string
  activeIcon: string
  motion: 'from-left' | 'from-right' | 'from-bottom' | 'from-top'
}

type Mode = {
  title: string
  speed: string
  temperature: string
}

const slides: SlideMeta[] = [
  {
    id: 'duo',
    navLabel: 'ФЕН-СТАЙЛЕР 2 В 1',
    shortLabel: '2 в 1',
    icon: iconDryer,
    activeIcon: iconDryerActive,
    motion: 'from-left',
  },
  {
    id: 'light',
    navLabel: 'СУПЕРЛЁГКИЙ',
    shortLabel: '500 г',
    icon: iconFeather,
    activeIcon: iconFeatherActive,
    motion: 'from-right',
  },
  {
    id: 'motor',
    navLabel: 'ИННОВАЦИОННЫЙ ЯПОНСКИЙ МОТОР',
    shortLabel: 'BLDC',
    icon: iconMotor,
    activeIcon: iconMotorActive,
    motion: 'from-bottom',
  },
  {
    id: 'modes',
    navLabel: '9 ПЕРСОНАЛЬНЫХ НАСТРОЕК',
    shortLabel: '9 AUTO',
    icon: iconPrograms,
    activeIcon: iconProgramsActive,
    motion: 'from-top',
  },
]

const modes: Mode[] = [
  {
    title: 'Интенсивный поток воздуха',
    speed: 'до 19 м/с',
    temperature: 'до 90°C',
  },
  {
    title: 'Умеренный поток воздуха',
    speed: 'до 12 м/с',
    temperature: 'до 70 - 90°C',
  },
  {
    title: 'Деликатная сушка',
    speed: '7 м/с',
    temperature: '50 - 70°C',
  },
  {
    title: 'Комбо-режим',
    speed: 'до 7 - 12 - 19 м/с',
    temperature: 'до 40 - 60°C',
  },
  {
    title: 'Холодный обдув',
    speed: 'до 19 м/с',
    temperature: 'до 25°C',
  },
]

const stories = [storyOne, storyTwo, storyThree, storyFour, storyFive, storySix]

function App() {
  const [activeSlide, setActiveSlide] = useState(0)
  const slideRefs = useRef<(HTMLElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const centeredEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (!centeredEntry) {
          return
        }

        const nextIndex = Number(
          (centeredEntry.target as HTMLElement).dataset.index,
        )

        if (Number.isFinite(nextIndex)) {
          setActiveSlide(nextIndex)
        }
      },
      {
        threshold: [0.35, 0.5, 0.65, 0.8],
      },
    )

    slideRefs.current.forEach((element) => {
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  const handleSelectSlide = (index: number) => {
    slideRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      block: 'center',
    })
  }

  return (
    <main
      className="product-page"
      style={{ '--active-slide': activeSlide } as React.CSSProperties}
    >
      <SideWheel
        activeIndex={activeSlide}
        items={slides}
        onSelect={handleSelectSlide}
      />

      <SlideSection
        refCallback={(element) => {
          slideRefs.current[0] = element
        }}
        index={0}
        isActive={activeSlide === 0}
        meta={slides[0]}
      >
        <DuoSlide />
      </SlideSection>

      <SlideSection
        refCallback={(element) => {
          slideRefs.current[1] = element
        }}
        index={1}
        isActive={activeSlide === 1}
        meta={slides[1]}
      >
        <LightSlide />
      </SlideSection>

      <SlideSection
        refCallback={(element) => {
          slideRefs.current[2] = element
        }}
        index={2}
        isActive={activeSlide === 2}
        meta={slides[2]}
      >
        <MotorSlide />
      </SlideSection>

      <SlideSection
        refCallback={(element) => {
          slideRefs.current[3] = element
        }}
        index={3}
        isActive={activeSlide === 3}
        meta={slides[3]}
      >
        <ModesSlide />
      </SlideSection>
    </main>
  )
}

function SlideSection({
  children,
  index,
  isActive,
  meta,
  refCallback,
}: {
  children: React.ReactNode
  index: number
  isActive: boolean
  meta: SlideMeta
  refCallback: (element: HTMLElement | null) => void
}) {
  return (
    <section
      ref={refCallback}
      className={`product-slide ${isActive ? 'is-active' : ''}`}
      data-index={index}
      data-motion={meta.motion}
      id={meta.id}
      aria-label={meta.navLabel}
    >
      {children}
    </section>
  )
}

function SideWheel({
  activeIndex,
  items,
  onSelect,
}: {
  activeIndex: number
  items: SlideMeta[]
  onSelect: (index: number) => void
}) {
  return (
    <nav className="side-wheel" aria-label="Навигация по слайдам">
      <div className="wheel-orbit" aria-hidden="true" />
      <div className="wheel-items">
        {items.map((item, index) => {
          const offset = getWheelOffset(index, activeIndex, items.length)
          const isActive = index === activeIndex

          return (
            <button
              className={`wheel-button ${isActive ? 'is-active' : ''}`}
              type="button"
              key={item.id}
              style={
                {
                  '--wheel-offset': offset,
                  '--wheel-abs-offset': Math.abs(offset),
                } as React.CSSProperties
              }
              aria-current={isActive ? 'step' : undefined}
              aria-label={item.navLabel}
              onClick={() => onSelect(index)}
            >
              <img src={isActive ? item.activeIcon : item.icon} alt="" />
            </button>
          )
        })}
      </div>
      <p className="wheel-label">{items[activeIndex].navLabel}</p>
    </nav>
  )
}

function getWheelOffset(index: number, activeIndex: number, total: number) {
  let offset = index - activeIndex

  if (offset > total / 2) {
    offset -= total
  }

  if (offset < -total / 2) {
    offset += total
  }

  return offset
}

function DuoSlide() {
  return (
    <article className="showcase-card duo-card">
      <div className="duo-heading">
        <h1>
          ФЕН и СТАЙЛЕР
          <span>в уникальном дизайне</span>
        </h1>
        <strong>2 в 1</strong>
      </div>

      <div className="duo-media duo-media-left">
        <span>Фен</span>
        <img src={dryerPhoto} alt="Девушка сушит волосы феном Yamaguchi" />
      </div>

      <img
        className="duo-product"
        src={heroProduct}
        alt="Фен и стайлер Yamaguchi рядом с волосами"
      />

      <div className="duo-media duo-media-right">
        <span>Стайлер</span>
        <img src={stylerPhoto} alt="Девушка укладывает волосы стайлером" />
      </div>
    </article>
  )
}

function LightSlide() {
  return (
    <article className="showcase-card light-card">
      <StarBadge className="light-badge">Не тяжелее чашки кофе</StarBadge>
      <img
        className="light-model"
        src={lightModel}
        alt="Девушка держит стайлер Yamaguchi и чашку кофе"
      />

      <div className="light-copy">
        <h2>СУПЕР-ЛЁГКИЙ</h2>
        <p>
          Уменьшает усталость рук при сушке волос, делая процедуру удобной и
          приятной даже после напряжённого рабочего дня.
        </p>
        <strong>500 г</strong>
      </div>
    </article>
  )
}

function MotorSlide() {
  return (
    <article className="showcase-card motor-card">
      <img
        className="motor-visual"
        src={motorVisual}
        alt="Бесщёточный мотор BLDC внутри фена Yamaguchi"
      />
      <div className="motor-copy">
        <h2>
          ДЛЯ ЦЕНИТЕЛЕЙ КОМФОРТА
          <span>И КАЧЕСТВА В УХОДЕ ЗА ВОЛОСАМИ</span>
        </h2>
        <p>Бесщёточный мотор BLDC</p>
      </div>
      <StarBadge className="motor-badge">Салонная мощность</StarBadge>
    </article>
  )
}

function ModesSlide() {
  const [activeMode, setActiveMode] = useState(0)
  const mode = modes[activeMode]

  return (
    <article className="showcase-card modes-card">
      <img
        className="modes-product"
        src={dryerProduct}
        alt="Фен Yamaguchi с длинным проводом"
      />

      <div className="modes-caption">
        <span>9 персональных настроек:</span>
        <strong>от классики до креатива</strong>
      </div>

      <ModePanel
        activeMode={activeMode}
        mode={mode}
        onSelectMode={setActiveMode}
      />

      <StarBadge className="modes-badge">
        Оптимальный ежедневный режим
      </StarBadge>

      <div className="stories" aria-label="Примеры использования">
        {stories.map((story, index) => (
          <img
            src={story}
            alt={`Пример использования стайлера ${index + 1}`}
            key={story}
          />
        ))}
      </div>
    </article>
  )
}

function ModePanel({
  activeMode,
  mode,
  onSelectMode,
}: {
  activeMode: number
  mode: Mode
  onSelectMode: (index: number) => void
}) {
  return (
    <div className="mode-panel">
      <h2>{mode.title}</h2>
      <div className="spec-list">
        <SpecPill type="air">{mode.speed}</SpecPill>
        <SpecPill type="heat">{mode.temperature}</SpecPill>
      </div>
      <div className="mode-dots" aria-label="Режимы работы">
        {modes.map((_, index) => (
          <button
            type="button"
            className={activeMode === index ? 'is-active' : ''}
            key={index}
            aria-label={`Режим ${index + 1}`}
            aria-pressed={activeMode === index}
            onClick={() => onSelectMode(index)}
          >
            {index + 1}
          </button>
        ))}
      </div>
    </div>
  )
}

function SpecPill({
  children,
  type,
}: {
  children: React.ReactNode
  type: 'air' | 'heat'
}) {
  return (
    <span className="spec-pill">
      <span className={`spec-icon spec-icon-${type}`} aria-hidden="true" />
      {children}
    </span>
  )
}

function StarBadge({
  children,
  className = '',
}: {
  children: React.ReactNode
  className?: string
}) {
  return <strong className={`star-badge ${className}`}>{children}</strong>
}

export default App
