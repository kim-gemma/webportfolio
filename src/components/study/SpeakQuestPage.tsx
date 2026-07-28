import { useEffect } from "react";

interface SpeakQuestPageProps {
  /** X 버튼/배경 클릭/ESC — 게임 화면으로 완전히 돌아간다 */
  onClose: () => void;
  /** "Study Space로 돌아가기" 버튼 — 한 단계만 뒤로 이동한다 */
  onBack: () => void;
}

export default function SpeakQuestPage({ onClose, onBack }: SpeakQuestPageProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="닫기">
          ×
        </button>

        <div className="modal-eyebrow">🎮 SpeakQuest</div>
        <h2 className="modal-title">SpeakQuest</h2>
        <p className="modal-paragraph">영어 문장을 듣고, 조립하고, 암기하며 단계별로 학습하는 공간입니다.</p>
        <p className="modal-meta">준비 중입니다.</p>

        <div className="study-page-actions">
          <button type="button" className="modal-top-button" onClick={onBack}>
            ← Study Space로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
}
