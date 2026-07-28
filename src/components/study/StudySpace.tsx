import { useEffect } from "react";
import { STUDY_SERVICES } from "../../data/studyServices";
import StudyServiceCard from "./StudyServiceCard";

interface StudySpaceProps {
  /** X 버튼/배경 클릭/ESC — 게임 화면으로 완전히 돌아간다 (게임은 언마운트되지 않는다) */
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export default function StudySpace({ onClose, onNavigate }: StudySpaceProps) {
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

        <div className="modal-eyebrow">📚 Study Space</div>
        <h2 className="modal-title">Study Space</h2>
        <p className="modal-paragraph">게임처럼 공부하고, 반복해서 복습하는 개인 학습 공간입니다.</p>

        <div className="study-grid">
          {STUDY_SERVICES.map((service) => (
            <StudyServiceCard key={service.id} service={service} onSelect={onNavigate} />
          ))}
        </div>
      </div>
    </div>
  );
}
