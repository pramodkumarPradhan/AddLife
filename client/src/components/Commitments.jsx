import { COMMITMENTS } from '../data/clinicData';

export default function Commitments() {
  return (
    <section className="section">
      <div className="container commitments-layout">
        <div>
          <span className="eyebrow">How We Work</span>
          <h2 className="section-title">No shortcuts, no crowded rooms, no guesswork.</h2>
          <p className="section-lead">
            Every patient starts with a full movement screen so we treat the root cause — not just today’s soreness.
          </p>
        </div>

        <div className="commitments-list">
          {COMMITMENTS.map((item) => (
            <div key={item.index} className="commitment-row">
              <span className="commitment-idx">{item.index}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
