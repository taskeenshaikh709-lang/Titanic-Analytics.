import { Award } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  MODEL_ACCURACY_CHART,
  MODEL_COMPARISON,
  MODEL_METRICS_CHART,
} from '../data/projectData';
import { useReveal } from '../hooks/useReveal';
import ChartTooltip from './ChartTooltip';
import SectionHeader from './SectionHeader';

export default function MachineLearningSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section id="ml-results" className="section section-divider">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeader
            eyebrow="Machine Learning Results"
            title="Model Comparison &amp; Classifier Selection"
            description="Trained on 11 selected input features using an 80:20 train-test split (random_state = 42). Random Forest outperformed Logistic Regression on overall accuracy and recall."
          />

          <div className="ml-top-grid">
            {MODEL_COMPARISON.map((item) => (
              <article
                key={item.model}
                className={`glass-card model-card ${item.selected ? 'selected' : ''}`}
              >
                <div className="model-header">
                  <h3>{item.model}</h3>
                  {item.selected ? (
                    <span className="badge-selected">
                      <Award size={14} />
                      Selected Model
                    </span>
                  ) : (
                    <span className="badge-baseline">Baseline Classifier</span>
                  )}
                </div>

                <div className="model-metrics-row">
                  <div className="model-metric-pill">
                    <span>Accuracy</span>
                    <strong>{item.accuracy.toFixed(2)}%</strong>
                  </div>
                  <div className="model-metric-pill">
                    <span>Precision</span>
                    <strong>{item.precision.toFixed(1)}%</strong>
                  </div>
                  <div className="model-metric-pill">
                    <span>Recall</span>
                    <strong>{item.recall.toFixed(1)}%</strong>
                  </div>
                </div>

                <p className="model-note">{item.notes}</p>
              </article>
            ))}
          </div>

          <div className="ml-charts-grid">
            <article className="glass-card viz-card">
              <div className="viz-card-head">
                <div>
                  <h3>Overall Metric Comparison (%)</h3>
                  <p className="viz-subtitle">Accuracy, Precision, and Recall side-by-side</p>
                </div>
                <span className="viz-pill">80:20 Split</span>
              </div>

              <div className="viz-canvas" style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MODEL_METRICS_CHART} margin={{ top: 10, right: 16, left: -8, bottom: 8 }} barGap={10}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                    <XAxis
                      dataKey="metric"
                      tick={{ fill: '#e2e8f0', fontSize: 12, fontWeight: 600 }}
                      axisLine={{ stroke: 'rgba(148,163,184,0.22)' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[55, 90]}
                      tickFormatter={(v) => `${v}%`}
                      tick={{ fill: '#8b9bb4', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<ChartTooltip suffix="%" />} />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="Logistic Regression" fill="#6366f1" radius={[7, 7, 0, 0]} maxBarSize={44} />
                    <Bar dataKey="Random Forest" fill="#22d3ee" radius={[7, 7, 0, 0]} maxBarSize={44} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="glass-card viz-card">
              <div className="viz-card-head">
                <div>
                  <h3>Accuracy Comparison</h3>
                  <p className="viz-subtitle">Random Forest leads at 81.01%</p>
                </div>
                <span className="viz-pill">+0.56% Gain</span>
              </div>

              <div className="viz-canvas" style={{ height: 300 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MODEL_ACCURACY_CHART} margin={{ top: 10, right: 16, left: -8, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                    <XAxis
                      dataKey="model"
                      tick={{ fill: '#e2e8f0', fontSize: 12, fontWeight: 600 }}
                      axisLine={{ stroke: 'rgba(148,163,184,0.22)' }}
                      tickLine={false}
                    />
                    <YAxis
                      domain={[76, 84]}
                      tickFormatter={(v) => `${v}%`}
                      tick={{ fill: '#8b9bb4', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip content={<ChartTooltip suffix="%" />} />
                    <Bar dataKey="accuracy" name="Test Accuracy" radius={[8, 8, 0, 0]} maxBarSize={68}>
                      <Cell fill="#a855f7" />
                      <Cell fill="#22d3ee" />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
