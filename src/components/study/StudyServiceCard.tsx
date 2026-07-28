import type { StudyService } from "../../data/studyServices";

interface StudyServiceCardProps {
  service: StudyService;
  onSelect: (href: string) => void;
}

/** 준비 중인 카드는 badge와 disabled 버튼만으로 상태를 표시하고, 클릭/키보드 활성화를 막는다. */
export default function StudyServiceCard({ service, onSelect }: StudyServiceCardProps) {
  const isAvailable = service.status === "available";

  return (
    <div className={`study-card${isAvailable ? "" : " study-card-disabled"}`}>
      {!isAvailable && <span className="study-status-badge">준비 중</span>}
      <div className="study-card-icon" aria-hidden="true">
        {service.icon}
      </div>
      <h3 className="study-card-title">{service.title}</h3>
      <p className="study-card-desc">{service.description}</p>
      <button
        type="button"
        className="study-card-button"
        disabled={!isAvailable}
        onClick={isAvailable ? () => onSelect(service.href) : undefined}
      >
        {isAvailable ? "학습 시작" : "준비 중"}
      </button>
    </div>
  );
}
