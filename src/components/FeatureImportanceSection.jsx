import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { FEATURE_IMPORTANCES } from '../data/projectData';
import { useReveal } from '../hooks/useReveal';
import ChartTooltip from './ChartTooltip';
import SectionHeader from './SectionHeader';

const BAR_COLORS = ['#22d3ee', '#38bdf8', '#60a5fa', '#818cf8', '#a855f7'];

export default function FeatureImportanceSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="feature-importance" className="section">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeader
            eyebrow="Feature Importance"
            title="Top Predictive Drivers in the Random Forest Classifier"
            description="Interactive horizontal breakdown of the highest-impact features extracted from the trained Random Forest model."
          />

          <div className="fi-grid">
            <article className="glass-card viz-card">
              <div className="viz-card-head">
                <div>
                  <h3>Feature Importance Ranking (%)</h3>
                  <p className="viz-subtitle">Top 5 features account for 89.34% of model split importance</p>
                </div>
                <span className="viz-pill">Random Forest</span>
              </div>

              <div className="viz-canvas" style={{ height: 340 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={FEATURE_IMPORTANCES}
                    layout="vertical"
                    margin={{ top: 8, right: 28, left: 16, bottom: 8 }}
                  >
                    <defs>
                      <filter id="barGlow" x="-10%" y="-20%" width="130%" height="140%">
                        <feDropShadow dx="0" dy="0" stdDeviation="3.5" floodColor="#22d3ee" floodOpacity="0.4" />
                      </filter>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" horizontal={false} />
                    <XAxis
                      type="number"
                      domain={[0, 34]}
                      tickFormatter={(v) => `${v}%`}
                      tick={{ fill: '#8b9bb4', fontSize: 11 }}
                      axisLine={{ stroke: 'rgba(148,163,184,0.22)' }}
                      tickLine={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="feature"
                      width={96}
                      tick={{ fill: '#f8fafc', fontSize: 12, fontWeight: 700 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      content={
                        <ChartTooltip
                          suffix="%"
                          extraFormatter={(row) =>
                            row ? (
                              <div className="chart-tooltip-row" style={{ maxWidth: 230 }}>
                                <span style={{ color: '#94a3b8' }}>{row.role}</span>
                              </div>
                            ) : null
                          }
                        />
                      }
                    />
                    <Bar
                      dataKey="importance"
                      name="Importance"
                      radius={[0, 8, 8, 0]}
                      maxBarSize={32}
                      filter="url(#barGlow)"
                      animationDuration={1100}
                    >
                      {FEATURE_IMPORTANCES.map((entry, idx) => (
                        <Cell key={entry.feature} fill={BAR_COLORS[idx % BAR_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </article>

            <div className="fi-list">
              {FEATURE_IMPORTANCES.map((item, idx) => (
                <article key={item.feature} className="glass-card fi-item-card">
                  <div className="fi-item-top">
                    <span className="fi-item-name">
                      #{idx + 1} &nbsp;<code>{item.feature}</code>
                    </span>
                    <span className="fi-item-score">{item.importance.toFixed(2)}%</span>
                  </div>
                  <p className="fi-item-role">{item.role}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
