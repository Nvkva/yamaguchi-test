import { useEffect, useRef, useState } from "react";
import heroProduct from "./assets/yamaguchi/фен моб 1.png";
import dryerPhoto from "./assets/yamaguchi/image (1).png";
import stylerPhoto from "./assets/yamaguchi/image (2).png";
import lightModel from "./assets/yamaguchi/-----------------25-30---------------------------- (2).png";
import motorVisual from "./assets/yamaguchi/image 41.png";
import dryerProduct from "./assets/yamaguchi/Mask group.png";
import storyOne from "./assets/yamaguchi/image (3).png";
import storyTwo from "./assets/yamaguchi/image (4).png";
import storyThree from "./assets/yamaguchi/image (5).png";
import storyFour from "./assets/yamaguchi/image (6).png";
import storyFive from "./assets/yamaguchi/image (7).png";
import storySix from "./assets/yamaguchi/image 31.png";
import iconProgramsActive from "./assets/yamaguchi/Frame 87612327.png";
import iconPrograms from "./assets/yamaguchi/Frame 87612328.png";
import iconFeatherActive from "./assets/yamaguchi/Group 87612052.png";
import iconMotorActive from "./assets/yamaguchi/Group 87612054.png";
import iconMotor from "./assets/yamaguchi/Group 87612055.png";
import iconFeather from "./assets/yamaguchi/Group 87612056.png";
import iconDryer from "./assets/yamaguchi/hairdryer-1.png";
import iconDryerActive from "./assets/yamaguchi/hairdryer.png";
import mobileDuoVisual from "./assets/mobile/image 48.png";
import mobileMotorVisual from "./assets/mobile/image 47.png";
import mobileModesVisual from "./assets/mobile/Frame 87612297.png";
import mobileLightModel from "./assets/mobile/light-model-mobile.png";
import windIcon from "./assets/mobile/wind-02.png";
import thermometerIcon from "./assets/mobile/thermometer-02.png";
import "./App.css";

type SlideMeta = {
  id: string;
  navLabel: string;
  shortLabel: string;
  icon: string;
  activeIcon: string;
};

type Mode = {
  title: string;
  speed: string;
  temperature: string;
};

const slides: SlideMeta[] = [
  {
    id: "duo",
    navLabel: "Фен-стайлер 2 в 1",
    shortLabel: "2 в 1",
    icon: iconDryer,
    activeIcon: iconDryerActive,
  },
  {
    id: "light",
    navLabel: "Суперлегкий",
    shortLabel: "500 г",
    icon: iconFeather,
    activeIcon: iconFeatherActive,
  },
  {
    id: "motor",
    navLabel: "Инновационный\nяпонский мотор",
    shortLabel: "BLDC",
    icon: iconMotor,
    activeIcon: iconMotorActive,
  },
  {
    id: "modes",
    navLabel: "9 персональных настроек:\nот классики до креатива",
    shortLabel: "9 AUTO",
    icon: iconPrograms,
    activeIcon: iconProgramsActive,
  },
];

const modes: Mode[] = [
  {
    title: "Интенсивный поток воздуха",
    speed: "до 19 м/с",
    temperature: "до 90°C",
  },
  {
    title: "Умеренный поток воздуха",
    speed: "до 12 м/с",
    temperature: "до 70 - 90°C",
  },
  {
    title: "Деликатная сушка",
    speed: "7 м/с",
    temperature: "50 - 70°C",
  },
  {
    title: "Комбо-режим",
    speed: "до 7 - 12 - 19 м/с",
    temperature: "до 40 - 60°C",
  },
  {
    title: "Комбо-режим",
    speed: "до 19 м/с",
    temperature: "до 25°C",
  },
];

const stories = [
  storyOne,
  storyTwo,
  storySix,
  storyThree,
  storyFour,
  storyFive,
];

function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isMobileLayout, setIsMobileLayout] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 760px)").matches
      : false,
  );
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const activeSlideRef = useRef(0);
  const isWheelLockedRef = useRef(false);
  const wheelLockTimeoutRef = useRef<number | null>(null);
  const wheelDeltaAccumulatorRef = useRef(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 760px)");
    const handleChange = (event: MediaQueryListEvent) => {
      setIsMobileLayout(event.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    activeSlideRef.current = activeSlide;
  }, [activeSlide]);

  useEffect(() => {
    if (isMobileLayout) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const centeredEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!centeredEntry) {
          return;
        }

        const nextIndex = Number(
          (centeredEntry.target as HTMLElement).dataset.index,
        );

        if (Number.isFinite(nextIndex)) {
          setActiveSlide(nextIndex);
        }
      },
      {
        threshold: [0.35, 0.5, 0.65, 0.8],
      },
    );

    slideRefs.current.forEach((element) => {
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, [isMobileLayout]);

  useEffect(() => {
    if (isMobileLayout) {
      return;
    }

    const unlockWheel = () => {
      isWheelLockedRef.current = false;

      if (wheelLockTimeoutRef.current !== null) {
        window.clearTimeout(wheelLockTimeoutRef.current);
        wheelLockTimeoutRef.current = null;
      }
    };

    const lockWheelForTransition = () => {
      isWheelLockedRef.current = true;
      wheelDeltaAccumulatorRef.current = 0;

      if (wheelLockTimeoutRef.current !== null) {
        window.clearTimeout(wheelLockTimeoutRef.current);
      }

      wheelLockTimeoutRef.current = window.setTimeout(() => {
        isWheelLockedRef.current = false;
        wheelLockTimeoutRef.current = null;
      }, 900);
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) {
        return;
      }

      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) {
        return;
      }

      event.preventDefault();

      if (isWheelLockedRef.current) {
        return;
      }

      wheelDeltaAccumulatorRef.current += event.deltaY;

      if (Math.abs(wheelDeltaAccumulatorRef.current) < 100) {
        return;
      }

      const direction = wheelDeltaAccumulatorRef.current > 0 ? 1 : -1;
      wheelDeltaAccumulatorRef.current = 0;

      const currentIndex = activeSlideRef.current;
      const nextIndex = Math.min(
        slides.length - 1,
        Math.max(0, currentIndex + direction),
      );

      if (nextIndex === currentIndex) {
        return;
      }

      lockWheelForTransition();
      slideRefs.current[nextIndex]?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    };

    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      window.removeEventListener("wheel", onWheel);
      unlockWheel();
      wheelDeltaAccumulatorRef.current = 0;
    };
  }, [isMobileLayout]);

  const handleSelectSlide = (index: number) => {
    slideRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <main className="product-page">
      {!isMobileLayout && (
        <SideWheel
          activeIndex={activeSlide}
          items={slides}
          onSelect={handleSelectSlide}
        />
      )}

      <SlideSection
        refCallback={(element) => {
          slideRefs.current[0] = element;
        }}
        index={0}
        isActive={isMobileLayout || activeSlide === 0}
        meta={slides[0]}
      >
        <DuoSlide isMobileLayout={isMobileLayout} />
      </SlideSection>

      <SlideSection
        refCallback={(element) => {
          slideRefs.current[1] = element;
        }}
        index={1}
        isActive={isMobileLayout || activeSlide === 1}
        meta={slides[1]}
        className="product-slide--light"
      >
        <LightSlide isMobileLayout={isMobileLayout} />
      </SlideSection>

      <SlideSection
        refCallback={(element) => {
          slideRefs.current[2] = element;
        }}
        index={2}
        isActive={isMobileLayout || activeSlide === 2}
        meta={slides[2]}
      >
        <MotorSlide isMobileLayout={isMobileLayout} />
      </SlideSection>

      <SlideSection
        refCallback={(element) => {
          slideRefs.current[3] = element;
        }}
        index={3}
        isActive={isMobileLayout || activeSlide === 3}
        meta={slides[3]}
        className="product-slide--modes"
      >
        <div className="modes-block">
          <ModesSlide isMobileLayout={isMobileLayout} />
        </div>
      </SlideSection>
    </main>
  );
}

function SlideSection({
  children,
  className = "",
  index,
  isActive,
  meta,
  refCallback,
}: {
  children: React.ReactNode;
  className?: string;
  index: number;
  isActive: boolean;
  meta: SlideMeta;
  refCallback: (element: HTMLElement | null) => void;
}) {
  return (
    <section
      ref={refCallback}
      className={`product-slide ${className} ${isActive ? "is-active" : ""}`.trim()}
      data-index={index}
      id={meta.id}
      aria-label={meta.navLabel}
    >
      {children}
    </section>
  );
}

/** Сколько иконок одновременно на дуге (центр + по 2 сверху и снизу) */
const WHEEL_SLOT_COUNT = 5;

/** Угловой диапазон дуги между крайними иконками */
const WHEEL_VISIBLE_ARC_DEG = 90;

const WHEEL_FEATHER_SLIDE_INDEX = slides.findIndex(
  (slide) => slide.id === "light",
);
const WHEEL_FEATHER_SLOT_OFFSET = -2;

const WHEEL_SLOT_OFFSETS = Array.from(
  { length: WHEEL_SLOT_COUNT },
  (_, index) => index - Math.floor(WHEEL_SLOT_COUNT / 2),
);

type WheelSlot = {
  offset: number;
  slideIndex: number;
};

function getWheelStepDeg() {
  return WHEEL_VISIBLE_ARC_DEG / (WHEEL_SLOT_COUNT - 1);
}

function getWheelPolar(offset: number, stepDeg: number) {
  const angle = (offset * stepDeg * Math.PI) / 180;

  return {
    x: Math.cos(angle),
    y: Math.sin(angle),
  };
}

function getWheelSlideIndex(
  activeIndex: number,
  offset: number,
  total: number,
) {
  return (activeIndex + offset + total) % total;
}

function getWheelSlots(activeIndex: number, total: number): WheelSlot[] {
  return WHEEL_SLOT_OFFSETS.map((offset) => {
    if (offset === WHEEL_FEATHER_SLOT_OFFSET) {
      const slideIndex =
        activeIndex === WHEEL_FEATHER_SLIDE_INDEX
          ? getWheelSlideIndex(activeIndex, -1, total)
          : WHEEL_FEATHER_SLIDE_INDEX;

      return { offset, slideIndex };
    }

    return {
      offset,
      slideIndex: getWheelSlideIndex(activeIndex, offset, total),
    };
  });
}

function SideWheel({
  activeIndex,
  items,
  onSelect,
}: {
  activeIndex: number;
  items: SlideMeta[];
  onSelect: (index: number) => void;
}) {
  const wheelStepDeg = getWheelStepDeg();

  return (
    <nav className="side-wheel" aria-label="Навигация по слайдам">
      <div className="wheel-stage">
        <div className="wheel-orbit" aria-hidden="true" />
        <div className="wheel-items">
          {getWheelSlots(activeIndex, items.length).map(
            ({ offset, slideIndex }) => {
              const item = items[slideIndex];
              const isActive = slideIndex === activeIndex;
              const { x, y } = getWheelPolar(offset, wheelStepDeg);

              return (
                <button
                  className={`wheel-button ${isActive ? "is-active" : ""}`}
                  type="button"
                  key={`${offset}-${slideIndex}`}
                  style={
                    {
                      "--wheel-x": x,
                      "--wheel-y": y,
                    } as React.CSSProperties
                  }
                  aria-current={isActive ? "step" : undefined}
                  aria-label={item.navLabel}
                  onClick={() => onSelect(slideIndex)}
                >
                  <img src={isActive ? item.activeIcon : item.icon} alt="" />
                </button>
              );
            },
          )}
        </div>
      </div>
      <p className="wheel-label">{items[activeIndex].navLabel}</p>
    </nav>
  );
}

function DuoSlide({ isMobileLayout }: { isMobileLayout: boolean }) {
  return (
    <article className="showcase-card duo-card">
      <span
        className="duo-bg-ellipse duo-bg-ellipse--white"
        aria-hidden="true"
      />
      <span
        className="duo-bg-ellipse duo-bg-ellipse--beige"
        aria-hidden="true"
      />
      <span
        className="duo-bg-ellipse duo-bg-ellipse--orange"
        aria-hidden="true"
      />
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
        src={isMobileLayout ? mobileDuoVisual : heroProduct}
        alt="Фен и стайлер Yamaguchi рядом с волосами"
      />

      <div className="duo-media duo-media-right">
        <span>Стайлер</span>
        <img src={stylerPhoto} alt="Девушка укладывает волосы стайлером" />
      </div>
    </article>
  );
}

function LightSlide({ isMobileLayout }: { isMobileLayout: boolean }) {
  return (
    <article className="showcase-card light-card">
      <div className="light-top-pill" aria-label="Легкость и комфорт в руке">
        <span className="light-top-pill__icon" aria-hidden="true">
          <img src={iconFeatherActive} alt="" />
        </span>
        <p>Легкость и комфорт в руке</p>
      </div>
      <StarBadge className="light-badge">Не тяжелее чашки кофе</StarBadge>
      {isMobileLayout ? (
        <>
          <div className="light-copy">
            <h2>Суперлёгкий</h2>
            <p>
              Уменьшает усталость рук при сушке волос, делая процедуру удобной и
              приятной даже после напряженного рабочего дня.
            </p>
            <strong>500 г</strong>
          </div>
          <img
            className="light-model"
            src={mobileLightModel}
            alt="Девушка держит стайлер Yamaguchi и чашку кофе"
          />
        </>
      ) : (
        <>
          <img
            className="light-model"
            src={lightModel}
            alt="Девушка держит стайлер Yamaguchi и чашку кофе"
          />
          <div className="light-copy">
            <h2>
              Супер-
              <span>легкий</span>
            </h2>
            <p>
              Уменьшает усталость рук при сушке волос, делая процедуру удобной и
              приятной даже после напряженного рабочего дня.
            </p>
            <strong>500 г</strong>
          </div>
        </>
      )}
    </article>
  );
}

function MotorSlide({ isMobileLayout }: { isMobileLayout: boolean }) {
  if (isMobileLayout) {
    return (
      <article className="showcase-card motor-card motor-card--mobile">
        <div
          className="motor-top-pill"
          aria-label="Инновационный японский мотор"
        >
          <span className="motor-top-pill__icon" aria-hidden="true">
            <img src={iconMotorActive} alt="" />
          </span>
          <p>Инновационный японский мотор</p>
        </div>

        <div className="motor-copy motor-copy--mobile">
          <h2>
            Для ценителей
            <span>комфорта</span>
            <span>и качества</span>
          </h2>
          <p>В уходе за волосами</p>
        </div>

        <div className="motor-mobile-media">
          <img
            className="motor-visual"
            src={mobileMotorVisual}
            alt="Бесщеточный мотор BLDC внутри фена Yamaguchi"
          />
          <p className="motor-mobile-media-caption">
            Бесщеточный
            <span>мотор BLDC</span>
          </p>
          <StarBadge className="motor-badge">Салонная мощность</StarBadge>
        </div>
      </article>
    );
  }

  return (
    <article className="showcase-card motor-card">
      <img
        className="motor-visual"
        src={motorVisual}
        alt="Бесщеточный мотор BLDC внутри фена Yamaguchi"
      />
      <div className="motor-copy">
        <h2>
          Для ценителей комфорта
          <span>и качества в уходе за волосами</span>
        </h2>
        <p>Бесщеточный мотор BLDC</p>
      </div>
      <StarBadge className="motor-badge">Салонная мощность</StarBadge>
    </article>
  );
}

function ModesSlide({ isMobileLayout }: { isMobileLayout: boolean }) {
  const [activeMode, setActiveMode] = useState(isMobileLayout ? 0 : 2);
  const mode = modes[activeMode];

  return (
    <>
      <div className="modes-mobile-header" aria-hidden="true">
        <div className="modes-mobile-badge">
          <img src={iconProgramsActive} alt="" />
        </div>
        <p>9 персональных настроек: от классики до креатива</p>
      </div>

      <article className="modes-showcase">
        <div className="modes-composition">
          <img
            className="modes-product"
            src={isMobileLayout ? mobileModesVisual : dryerProduct}
            alt="Фен Yamaguchi с длинным проводом"
          />

          <ModePanel
            activeMode={activeMode}
            mode={mode}
            onSelectMode={setActiveMode}
          />

          <StarBadge className="modes-badge">
            Оптимальный ежедневный режим
          </StarBadge>
        </div>
      </article>

      <div className="stories" aria-label="Примеры использования">
        {stories.map((story, index) => (
          <div className="story-card" key={story}>
            <img
              src={story}
              alt={`Пример использования стайлера ${index + 1}`}
            />
          </div>
        ))}
      </div>
    </>
  );
}

function ModePanel({
  activeMode,
  mode,
  onSelectMode,
}: {
  activeMode: number;
  mode: Mode;
  onSelectMode: (index: number) => void;
}) {
  return (
    <div className="mode-panel">
      <div className="mode-card">
        <h2>{mode.title}</h2>
        <div className="spec-list">
          <SpecPill type="air">{mode.speed}</SpecPill>
          <SpecPill type="heat">{mode.temperature}</SpecPill>
        </div>
      </div>
      <div className="mode-dots" aria-label="Режимы работы">
        {modes.map((_, index) => (
          <button
            type="button"
            className={activeMode === index ? "is-active" : ""}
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
  );
}

function SpecPill({
  children,
  type,
}: {
  children: React.ReactNode;
  type: "air" | "heat";
}) {
  const iconSrc = type === "air" ? windIcon : thermometerIcon;

  return (
    <span className="spec-pill">
      <img className="spec-icon" src={iconSrc} alt="" aria-hidden="true" />
      {children}
    </span>
  );
}

function StarBadge({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <strong className={`star-badge ${className}`}>
      <span className="star-badge__text">{children}</span>
    </strong>
  );
}

export default App;
