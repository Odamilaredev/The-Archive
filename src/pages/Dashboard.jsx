import { useState } from 'react';
import { topics } from '../data/content';
import TopicPage from './TopicPage';
import Navbar from '../components/Navbar';
import './Dashboard.css';

const mathTopics = topics.filter(t => t.category === 'math');
const sciTopics  = topics.filter(t => t.category === 'science');

export default function Dashboard() {
  const [selected, setSelected] = useState(null);

  if (selected) {
    return (
      <>
        <Navbar onTopicSelect={setSelected} />
        <TopicPage topic={selected} onBack={() => setSelected(null)} />
      </>
    );
  }

  return (
    <>
      <Navbar onTopicSelect={setSelected} />
      <main className="dashboard lagoon-bg">
        <div className="container">
          <div className="dash-hero fade-up">
            <p className="dash-est">EST. 2023</p>
            <h1 className="dash-title">Science &amp; Math Hub</h1>
            <p className="dash-sub">Explore topics at your own pace in a calm, focused environment.</p>
          </div>

          <section className="dash-section fade-up" style={{ animationDelay: '0.1s' }}>
            <div className="section-header">
              <span className="section-badge math-badge">Mathematics</span>
              <h2 className="section-title">Mathematical Sciences</h2>
            </div>
            <div className="topic-grid">
              {mathTopics.map((t, i) => (
                <TopicCard key={t.id} topic={t} delay={i * 0.07} onClick={() => setSelected(t)} />
              ))}
            </div>
          </section>

          <section className="dash-section fade-up" style={{ animationDelay: '0.2s' }}>
            <div className="section-header">
              <span className="section-badge sci-badge">Sciences</span>
              <h2 className="section-title">Natural Sciences</h2>
            </div>
            <div className="topic-grid">
              {sciTopics.map((t, i) => (
                <TopicCard key={t.id} topic={t} delay={i * 0.07} onClick={() => setSelected(t)} />
              ))}
            </div>
          </section>
        </div>
      </main>
    </>
  );
}

function TopicCard({ topic, delay, onClick }) {
  return (
    <button
      className="topic-card fade-up"
      style={{ animationDelay: `${delay}s`, '--card-color': topic.color, '--card-accent': topic.accent }}
      onClick={onClick}
    >
      <div className="card-icon-wrap">
        <span className="card-icon">{topic.icon}</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{topic.label}</h3>
        <p className="card-desc">{topic.description}</p>
        <div className="card-meta">
          <span>{topic.articles.length} article{topic.articles.length !== 1 ? 's' : ''}</span>
          <span>{topic.problems.length} problems</span>
        </div>
      </div>
      <div className="card-arrow">→</div>
    </button>
  );
}
