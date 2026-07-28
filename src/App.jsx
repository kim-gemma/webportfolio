import { useRef, useState, useEffect, useCallback } from "react";
import { GameProvider, useGame } from "./context/GameContext";
import { usePhaserGame, useKeyboardInput } from "./hooks";

import TopBar from "./components/TopBar";
import ZoneHint from "./components/ZoneHint";
import FooterHint from "./components/FooterHint";
import VirtualJoystick from "./components/VirtualJoystick";
import ZoneModal from "./components/ZoneModal";
import MailboxModal from "./components/MailboxModal";
import MailboxHint from "./components/MailboxHint";
import NpcAiHint from "./components/NpcAiHint";
import FloatingActionArea from "./components/FloatingActionArea";
import QuickNavigation from "./components/QuickNavigation";
import { ChatProvider } from "./chat/context/ChatContext";
import ChatModal from "./chat/components/ChatModal";
import { NpcChatProvider, useNpcChat } from "./npcChat/context/NpcChatContext";
import NpcChatModal from "./npcChat/components/NpcChatModal";
import AdminDashboard from "./components/admin/AdminDashboard";
import StudySpace from "./components/study/StudySpace";
import SpeakQuestPage from "./components/study/SpeakQuestPage";

function GameContent({ studyRoute, onNavigate }) {
  const gameContainerRef = useRef(null);
  const {
    activeZone,
    closeZone,
    isMobile,
    setIsMobile,
    currentScene,
    openZone,
    mailboxModalOpen,
    closeMailboxModal,
  } = useGame();
  const { npcChatOpen, closeNpcChat } = useNpcChat();

  // 게임 인스턴스 초기화
  usePhaserGame(gameContainerRef);
  
  // 키보드 입력 처리
  useKeyboardInput();

  // 모바일 감지
  useEffect(() => {
    const handleMediaChange = () => {
      setIsMobile(
        window.matchMedia("(max-width: 768px), (pointer: coarse)").matches
      );
    };

    handleMediaChange();
    const mediaQuery = window.matchMedia(
      "(max-width: 768px), (pointer: coarse)"
    );
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, [setIsMobile]);

  // Escape 키로 모달 닫기
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code !== "Escape") return;
      if (npcChatOpen) {
        closeNpcChat();
      } else if (mailboxModalOpen) {
        closeMailboxModal();
      } else if (activeZone) {
        closeZone();
      } else if (studyRoute) {
        onNavigate("/");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeZone, closeZone, mailboxModalOpen, closeMailboxModal, npcChatOpen, closeNpcChat, studyRoute, onNavigate]);

  const handleJoystick = useCallback((x, y) => {
    if (currentScene) {
      currentScene.setJoystickVector(x, y);
    }
  }, [currentScene]);

  // GardenScene이 준비된 시점(PLAY로 두 번째 화면에 진입한 시점)부터 TopBar를 보여준다
  const gameStarted = Boolean(currentScene);

  const handleHomeSelect = useCallback(() => {
    const alreadyHome =
      !activeZone && !mailboxModalOpen && (currentScene?.isAtHome?.() ?? true);
    if (alreadyHome) return;

    closeZone();
    closeMailboxModal();
    currentScene?.movePlayerHome?.();
  }, [activeZone, mailboxModalOpen, currentScene, closeZone, closeMailboxModal]);

  const handleZoneSelect = useCallback((zoneKey) => {
    closeMailboxModal();
    currentScene?.movePlayerToZone?.(zoneKey);
    openZone(zoneKey);
  }, [closeMailboxModal, currentScene, openZone]);

  return (
    <div className="app-shell">
      {gameStarted && (
        <TopBar
          onHomeSelect={handleHomeSelect}
          onZoneSelect={handleZoneSelect}
          onStudySelect={() => onNavigate("/study")}
        />
      )}

      <div className="game-stage" ref={gameContainerRef}>
        {/* 게임 캔버스가 렌더링되는 영역 */}
        {/* ZoneHint는 게임 위에 오버레이됨 (모바일 전용 "입장하기" 버튼) */}
        <ZoneHint isMobile={isMobile} />
        <MailboxHint isMobile={isMobile} />
        <NpcAiHint isMobile={isMobile} />
        {gameStarted && <QuickNavigation onSelect={handleZoneSelect} />}
      </div>

      {isMobile && gameStarted && <VirtualJoystick onMove={handleJoystick} />}

      {/* Online Visitors 배지 + Contact 버튼을 우측 하단에 하나로 묶어 보여준다.
          Contact는 Loading/Intro 연출 중에는 숨기고 GardenScene 입장 후에만 노출한다. */}
      <FloatingActionArea gameStarted={gameStarted} studyRoute={studyRoute} />

      {activeZone && (
        <ZoneModal zoneKey={activeZone} onClose={closeZone} />
      )}

      {mailboxModalOpen && <MailboxModal onClose={closeMailboxModal} />}

      {studyRoute === "study" && (
        <StudySpace onClose={() => onNavigate("/")} onNavigate={onNavigate} />
      )}

      {studyRoute === "speakquest" && (
        <SpeakQuestPage onClose={() => onNavigate("/")} onBack={() => onNavigate("/study")} />
      )}

      <FooterHint isMobile={isMobile} />
    </div>
  );
}

export default function App() {
  const [pathname, setPathname] = useState(window.location.pathname);

  // 브라우저 뒤로가기/앞으로가기 시 pathname 상태를 동기화한다
  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((path) => {
    window.history.pushState({}, "", path);
    setPathname(path);
  }, []);

  if (pathname === "/admin") {
    return <AdminDashboard />;
  }

  // Study Space는 게임 화면 위에 뜨는 오버레이라 게임 자체는 계속 마운트되어 있어야 한다
  // (X를 누르면 창만 닫히고 게임 인트로가 다시 재생되면 안 된다).
  const studyRoute =
    pathname === "/study" ? "study" : pathname === "/study/speakquest" ? "speakquest" : null;

  return (
    <ChatProvider>
      <NpcChatProvider>
        <GameProvider>
          <GameContent studyRoute={studyRoute} onNavigate={navigate} />
        </GameProvider>
        <NpcChatModal />
      </NpcChatProvider>
      <ChatModal />
    </ChatProvider>
  );
}
