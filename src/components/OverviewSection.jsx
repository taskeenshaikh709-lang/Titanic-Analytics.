import { Percent, UserCheck, UserX, Users } from 'lucide-react';
import { useCountUp } from '../hooks/useCountUp';
import { useReveal } from '../hooks/useReveal';
import SectionHeader from './SectionHeader';

function AnimatedKpiCard({ icon: Icon, label, target, decimals = 0, suffix = '', tag, subtitle, purple }) {
  const { ref, isVisible } = useReveal(0.2);
  const animatedValue = useCountUp(target, isVisible, 1100, decimals);

  return (
    <article ref={ref} className={`glass-card kpi-card reveal ${isVisible ? 'is-visible' : ''}`}>
      <div className="kpi-top">
        <div className={`kpi-icon ${purple ? 'purple' : ''}`}>
          <Icon size={20} />
        </div>
        <span className="kpi-tag">{tag}</span>
      </div>
      <div className="kpi-value">
        {decimals > 0 ? animatedValue.toFixed(decimals) : Math.round(animatedValue).toLocaleString()}
        {suffix}
      </div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-sub">{subtitle}</div>
    </article>
  );
}

export default function OverviewSection({ overview }) {
  const totalPassengers = overview?.totalPassengers ?? 891;
  const survivors = overview?.survivors ?? 342;
  const nonSurvivors = overview?.nonSurvivors ?? 549;
  const survivalRate = overview?.survivalRate ?? 38.38;
  const columnCount = overview?.columnCount ?? 16;

  return (
    <section id="overview" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="Overview"
          title="Cohort Snapshot Computed from Cleaned Dataset"
          description={`Live summary metrics calculated directly from ${totalPassengers} passenger rows and ${columnCount} engineered columns in titanic_clean.csv.`}
        />

        <div className="overview-grid">
          <AnimatedKpiCard
            icon={Users}
            label="Total Passengers"
            target={totalPassengers}
            tag="N = 100%"
            subtitle={`${columnCount} columns in cleaned CSV`}
          />
          <AnimatedKpiCard
            icon={UserCheck}
            label="Survivors"
            target={survivors}
            tag="Survived = 1"
            subtitle="Positive target class"
            purple
          />
          <AnimatedKpiCard
            icon={UserX}
            label="Non-Survivors"
            target={nonSurvivors}
            tag="Survived = 0"
            subtitle="Negative target class"
          />
          <AnimatedKpiCard
            icon={Percent}
            label="Survival Rate"
            target={survivalRate}
            decimals={2}
            suffix="%"
            tag="Class Ratio"
            subtitle="Overall historical survival share"
            purple
          />
        </div>
      </div>
    </section>
  );
}
