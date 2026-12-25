import { Compass, Layers, ShieldAlert, TrendingUp } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

export default function KeyInsightsSection({ overview, survivalByClass }) {
  const { ref, isVisible } = useReveal();

  const femaleRate = overview?.femaleSurvivalRate ?? 74.2;
  const maleRate = overview?.maleSurvivalRate ?? 18.9;
  const soloRate = overview?.soloSurvivalRate ?? 30.3;
  const familyRate = overview?.familySurvivalRate ?? 50.6;
  const class1 = survivalByClass?.[0]?.survivalRate ?? 63.0;
  const class3 = survivalByClass?.[2]?.survivalRate ?? 24.2;

  const insights = [
    {
      icon: ShieldAlert,
      stat: `${femaleRate}% vs ${maleRate}%`,
      title: 'Gender Created the Largest Survival Disparity',
      detail:
        'Female passengers had nearly four times the survival rate of male passengers, matching evacuation priority and ranking Sex_male #2 in Random Forest importance (24.28%).',
    },
    {
      icon: Layers,
      stat: `${class1}% → ${class3}%`,
      title: 'Socio-Economic Status Directly Impacted Access',
      detail:
        '1st Class passengers survived at more than double the rate of 3rd Class passengers, closely tied to higher ticket fares (top feature at 28.42%).',
    },
    {
      icon: TrendingUp,
      stat: `${familyRate}% vs ${soloRate}%`,
      title: 'Traveling with Family Improved Survival Odds',
      detail:
        'Engineered features `family_size` and `is_alone` revealed that accompanied travelers survived at a substantially higher rate than solo passengers.',
    },
    {
      icon: Compass,
      stat: '81.01% Accuracy',
      title: 'Non-Linear Tree Splits Outperformed Linear Baseline',
      detail:
        'Random Forest captured interactions between Fare, Sex_male, Age, and Pclass—lifting recall from 68.1% (Logistic Regression) to 71.0%.',
    },
  ];

  return (
    <section id="insights" className="section section-divider">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeader
            eyebrow="Insights"
            title="Key Findings from Exploratory Analysis &amp; Modeling"
            description="Data-backed conclusions combining live CSV cohort statistics and Random Forest feature attribution."
          />

          <div className="insights-grid">
            {insights.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="glass-card insight-card">
                  <div className="insight-top">
                    <div className="insight-icon">
                      <Icon size={20} />
                    </div>
                    <span className="insight-stat">{item.stat}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
