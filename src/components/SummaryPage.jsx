import { PORTFOLIO_DATA } from "../data/portfolioData";
import { RESUME_LINK } from "../config/resume";

/** /summary: 게임(Phaser) 없이 경력·금융 프로젝트·이력서를 한 화면에서 훑어보는 페이지 */
export default function SummaryPage({ onBack }) {
  const { profile, experience } = PORTFOLIO_DATA;
  const finance = experience.filter((exp) => exp.finance);
  const others = experience.filter((exp) => !exp.finance);

  return (
    <main className="summary-page">
      <div className="summary-inner">
        <a
          className="summary-back"
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onBack();
          }}
        >
          ← 게임형 포트폴리오로 돌아가기
        </a>

        <header>
          <h1 className="summary-name">{profile.name}</h1>
          <p className="summary-role">{profile.role} · 경력 {profile.yearsExperience}</p>
          <p className="modal-paragraph">{profile.tagline}</p>
          <p className="summary-links">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          </p>
          <a className="summary-resume" {...RESUME_LINK}>📄 이력서 다운로드</a>
        </header>

        <section>
          <h2 className="summary-heading">금융 프로젝트</h2>
          {finance.map((exp) => (
            <article key={exp.id} className="summary-card">
              <h3>{exp.company}</h3>
              <p className="summary-meta">{exp.year} · {exp.role}</p>
              <ul>
                {exp.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <div className="project-tags">
                {exp.stack.map((s) => <span key={s} className="project-tag">{s}</span>)}
              </div>
            </article>
          ))}
        </section>

        <section>
          <h2 className="summary-heading">이전 경력 · 교육</h2>
          {others.map((exp) => (
            <article key={exp.id} className="summary-card">
              <h3>{exp.company}</h3>
              <p className="summary-meta">{exp.year} · {exp.role}</p>
              <p>{exp.summary}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
