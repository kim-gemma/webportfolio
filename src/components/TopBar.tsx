import { useEffect, useRef } from "react";
import { useGame } from "../context/GameContext";
import { ZONES, ZONE_META } from "../config/zonesConfig";
import ThemeToggle from "./ThemeToggle";

const TOP_BAR_LABELS: Record<string, string> = {
  about: "About",
  technologies: "Skills",
  cv: "CV",
  projects: "Projects",
  architecture: "Architecture",
  contact: "Contact",
};

export interface TopBarProps {
  /** "HOME" 텍스트를 클릭하거나 키보드로 선택했을 때 호출된다 (플레이어를 홈 위치로 이동) */
  onHomeSelect: () => void;
  /** 데스크톱 가로 메뉴 또는 모바일 메뉴에서 zone 버튼을 클릭했을 때 호출된다 */
  onZoneSelect: (zoneKey: string) => void;
  /** "Study Space" 메뉴를 클릭했을 때 호출된다 (/study로 이동) */
  onStudySelect: () => void;
  /** "요약" 메뉴를 클릭했을 때 호출된다 (/summary를 게임 위에 띄운다) */
  onSummarySelect: () => void;
}

/**
 * 화면 상단 고정 내비게이션 바. 데스크톱에서는 가로 메뉴(zone 버튼)를, 768px 이하
 * 모바일에서는 햄버거 메뉴로 전환해 보여준다. `useGame()`의 `hintZone`/`activeZone`을
 * 구독해 현재 가까이 있거나 들어가 있는 zone의 메뉴 항목을 강조(active)한다.
 */
export default function TopBar({ onHomeSelect, onZoneSelect, onStudySelect, onSummarySelect }: TopBarProps) {
  const {
    hintZone,
    activeZone,
    mobileMenuOpen: menuOpen,
    setMobileMenuOpen: setMenuOpen,
  } = useGame();
  const highlighted = activeZone || hintZone;
  const isStudyActive = window.location.pathname.startsWith("/study");
  const headerRef = useRef<HTMLHeadElement>(null);

  // 실제 렌더링된 TopBar 높이를 CSS 변수로 노출해 Online Visitors Badge 등
  // 떠 있는 UI가 TopBar 높이(safe-area, 햄버거 버튼 크기 등에 따라 가변적)에
  // 맞춰 간격을 계산할 수 있게 한다.
  useEffect(() => {
    const headerEl = headerRef.current;
    if (!headerEl) return;
    const updateHeight = () => {
      document.documentElement.style.setProperty("--topbar-height", `${headerEl.offsetHeight}px`);
    };
    updateHeight();
    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(headerEl);
    return () => resizeObserver.disconnect();
  }, []);

  // 모바일 메뉴가 열려 있을 때 ESC로 닫을 수 있게 한다
  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const handleHomeClick = () => {
    setMenuOpen(false);
    onHomeSelect();
  };

  const handleHomeKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleHomeClick();
    }
  };

  const handleZoneClick = (zoneKey: string) => {
    onZoneSelect(zoneKey);
    setMenuOpen(false);
  };

  const handleStudyClick = () => {
    onStudySelect();
    setMenuOpen(false);
  };

  const handleSummaryClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    onSummarySelect();
  };

  const renderZoneButtons = (extraClassName = "") => {
    const buttons: React.ReactNode[] = [];

    ZONES.forEach((zoneKey) => {
      buttons.push(
        <button
          key={zoneKey}
          className={`top-bar-link${extraClassName ? ` ${extraClassName}` : ""}${highlighted === zoneKey ? " active" : ""}`}
          style={highlighted === zoneKey ? ({ "--zone-color": ZONE_META[zoneKey].color } as React.CSSProperties) : undefined}
          onClick={() => handleZoneClick(zoneKey)}
        >
          <span className="top-bar-link-icon">{ZONE_META[zoneKey].icon}</span>
          {TOP_BAR_LABELS[zoneKey]}
        </button>
      );

      // Projects와 Architecture 사이에 Study Space 메뉴를 끼워 넣는다
      if (zoneKey === "projects") {
        buttons.push(
          <button
            key="study-space"
            className={`top-bar-link${extraClassName ? ` ${extraClassName}` : ""}${isStudyActive ? " active" : ""}`}
            onClick={handleStudyClick}
          >
            <span className="top-bar-link-icon">📚</span>
            Study Space
          </button>
        );
      }
    });

    return buttons;
  };

  return (
    <>
      <header className="top-bar" ref={headerRef}>
        <span
          className="top-bar-name"
          onClick={handleHomeClick}
          onKeyDown={handleHomeKeyDown}
          role="button"
          tabIndex={0}
          aria-label="홈으로 이동"
          title="홈으로 이동"
        >
          HOME
        </span>

        {/* PC: 가로 메뉴. 768px 이하에서는 CSS로 숨기고 햄버거 메뉴를 대신 보여준다 */}
        <nav className="top-bar-nav top-bar-nav-desktop" aria-label="주요 메뉴">
          {renderZoneButtons()}
          <a className="top-bar-link" href="/summary" onClick={handleSummaryClick}>⚡ 요약</a>
        </nav>

        {/* 데스크탑/모바일 모두 항상 노출 — 햄버거 메뉴 안에 숨기지 않는다 */}
        <ThemeToggle />

        {/* 모바일(768px 이하): 햄버거 버튼. CSS로 PC에서는 숨긴다 */}
        <button
          type="button"
          className="hamburger-btn"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu-panel"
          aria-label={menuOpen ? "메뉴 닫기" : "메뉴 열기"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="hamburger-icon" aria-hidden="true">
            {menuOpen ? "✕" : "☰"}
          </span>
        </button>

        {menuOpen && (
          <div id="mobile-menu-panel" className="mobile-menu-panel" role="menu">
            <nav className="mobile-menu-nav" aria-label="주요 메뉴">
              {renderZoneButtons("mobile-menu-link")}
              <a className="top-bar-link mobile-menu-link" href="/summary" onClick={handleSummaryClick}>⚡ 30초 요약</a>
            </nav>
          </div>
        )}
      </header>

      {/* header의 backdrop-filter 안에 두면 fixed가 header 영역에만 적용되므로 밖에 둔다 */}
      {menuOpen && (
        <button
          type="button"
          className="mobile-menu-backdrop"
          aria-label="메뉴 닫기"
          onClick={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
