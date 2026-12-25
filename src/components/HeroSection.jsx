import { ArrowRight, Cpu, Sparkles, User } from 'lucide-react';
import { PROJECT_META } from '../data/projectData';
import { useCountUp } from '../hooks/useCountUp';

export default function HeroSection({ overview }) {
  const totalPassengers = overview?.totalPassengers ?? 891;
  const survivalRate = overview?.survivalRate ?? 38.38;
  const femaleRate = overview?.femaleSurvivalRate ?? 74.2;
  const maleRate = overview?.maleSurvivalRate ?? 18.9;

  const animPassengers = useCountUp(totalPassengers, true, 1000, 0);
  const animSurvival = useCountUp(survivalRate, true, 1100, 2);
  const animAccuracy = useCountUp(81.01, true, 1200, 2);

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div>
            <div className="hero-badge">
              <Sparkles size={14} />
              Data Science &amp; ML Analytics Portfolio
            </div>
            <h1>{PROJECT_META.title}</h1>
            <p className="hero-subtitle">{PROJECT_META.subtitle}</p>
            <p className="hero-desc">
              A live, dataset-driven analytics showcase parsing all 891 cleaned Titanic passenger
              records in the browser—uncovering demographic survival divides, feature engineering
              impact, and Random Forest classification performance.
            </p>

            <div className="hero-meta">
              <span className="hero-meta-item">
                <User size={16} />
                Developer: <strong>{PROJECT_META.developer}</strong>
              </span>
              <span className="hero-meta-item">
                <Cpu size={16} />
                Selected Model: <strong>Random Forest (81.01% Accuracy)</strong>
              </span>
            </div>

            <div className="hero-actions">
              <a href="#eda" className="btn btn-primary">
                Explore Analysis
                <ArrowRight size={17} />
              </a>
              <a href="#ml-results" className="btn btn-secondary">
                View Model Results
              </a>
            </div>
          </div>

          <div className="hero-panel" aria-label="Titanic Telemetry Summary">
            <div className="hero-panel-top">
              <span>TITANIC_CLEAN.CSV • LIVE TELEMETRY</span>
              <span className="pulse-badge">
                <span className="pulse-dot" />
                CSV Parsed
              </span>
            </div>

            <div className="hero-story-grid">
              <div className="hero-stat-tile">
                <span>Passengers</span>
                <strong>{Math.round(animPassengers)}</strong>
              </div>
              <div className="hero-stat-tile">
                <span>Survival Rate</span>
                <strong>{animSurvival.toFixed(2)}%</strong>
              </div>
              <div className="hero-stat-tile">
                <span>Best Accuracy</span>
                <strong>{animAccuracy.toFixed(2)}%</strong>
              </div>
            </div>

            <div className="hero-story-bars">
              <div className="story-bar-row">
                <div className="story-bar-label">
                  <span>Female Survival Rate</span>
                  <strong>{femaleRate.toFixed(1)}%</strong>
                </div>
                <div className="story-track">
                  <div className="story-fill" style={{ width: `${femaleRate}%` }} />
                </div>
              </div>

              <div className="story-bar-row">
                <div className="story-bar-label">
                  <span>Male Survival Rate</span>
                  <strong>{maleRate.toFixed(1)}%</strong>
                </div>
                <div className="story-track">
                  <div className="story-fill" style={{ width: `${maleRate}%` }} />
                </div>
              </div>

              <div className="story-bar-row">
                <div className="story-bar-label">
                  <span>Top 3 Features Combined Weight</span>
                  <strong>76.63%</strong>
                </div>
                <div className="story-track">
                  <div className="story-fill" style={{ width: '76.63%' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
