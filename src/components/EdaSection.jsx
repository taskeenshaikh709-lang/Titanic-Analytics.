import { useState } from 'react';
import { Database } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useReveal } from '../hooks/useReveal';
import ChartTooltip from './ChartTooltip';
import SectionHeader from './SectionHeader';

const CYAN = '#22d3ee';
const PURPLE = '#a855f7';
const BLUE = '#3b82f6';
const SLATE_BAR = '#475569';

export default function EdaSection({ analytics, loading, error }) {
  const { ref, isVisible } = useReveal();
  const [classMetricMode, setClassMetricMode] = useState('rate');
  const [missingMode, setMissingMode] = useState('raw');

  if (loading) {
    return (
      <section id="eda" className="section section-divider">
        <div className="container">
          <SectionHeader
            eyebrow="Exploratory Data Analysis"
            title="Interactive Dataset Visualizations"
            description="Parsing titanic_clean.csv in the browser..."
          />
          <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', color: '#94a3b8' }}>
            Loading 891 passenger records from <code>/data/titanic_clean.csv</code>...
          </div>
        </div>
      </section>
    );
  }

  if (error || !analytics) {
    return (
      <section id="eda" className="section section-divider">
        <div className="container">
          <SectionHeader
            eyebrow="Exploratory Data Analysis"
            title="Interactive Dataset Visualizations"
            description="Unable to parse dataset CSV."
          />
          <div className="glass-card" style={{ padding: '1.5rem', color: '#fb7185' }}>
            {error || 'Failed to load titanic_clean.csv'}
          </div>
        </div>
      </section>
    );
  }

  const {
    overview,
    survivalDistribution,
    survivalByGender,
    survivalByClass,
    ageHistogram,
    fareHistogram,
    familySizeAnalysis,
    cleanedMissingAudit,
    rawMissingAudit,
  } = analytics;

  const missingData = missingMode === 'raw' ? rawMissingAudit : cleanedMissingAudit;

  return (
    <section id="eda" className="section section-divider">
      <div className="container">
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeader
            eyebrow="Exploratory Data Analysis"
            title="Interactive Visual Analytics from Live CSV Data"
            description="Every chart below is computed dynamically in the browser from titanic_clean.csv using PapaParse and rendered with Recharts."
          />

          <div className="eda-status-bar">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <Database size={16} color="#22d3ee" />
              <span>
                Source: <code>/data/titanic_clean.csv</code> ({overview.totalPassengers} rows × {overview.columnCount} columns)
              </span>
            </span>
            <span style={{ color: '#22d3ee', fontWeight: 600 }}>
              Hover bars &amp; slices for exact passenger counts and rates
            </span>
          </div>

          <div className="eda-charts-grid">
            {/* 1. Survival Distribution (Donut Chart) */}
            <article className="glass-card viz-card">
              <div className="viz-card-head">
                <div>
                  <h3>1. Survival Distribution</h3>
                  <p className="viz-subtitle">Target class split across 891 passengers</p>
                </div>
                <span className="viz-pill">{overview.survivalRate}% Survived</span>
              </div>

              <div className="viz-canvas">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <defs>
                      <filter id="cyanGlow" x="-20%" y="-20%" width="140%" height="140%">
                        <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#22d3ee" floodOpacity="0.45" />
                      </filter>
                    </defs>
                    <Pie
                      data={survivalDistribution}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={64}
                      outerRadius={98}
                      paddingAngle={4}
                      stroke="rgba(4, 7, 17, 0.8)"
                      strokeWidth={2}
                    >
                      <Cell fill={PURPLE} />
                      <Cell fill={CYAN} filter="url(#cyanGlow)" />
                    </Pie>
                    <Tooltip
                      content={
                        <ChartTooltip
                          extraFormatter={(row) =>
                            row ? (
                              <div className="chart-tooltip-row">
                                <span>Share</span>
                                <strong>{row.pct}%</strong>
                              </div>
                            ) : null
                          }
                        />
                      }
                    />
                    <Legend verticalAlign="bottom" wrapperStyle={{ fontSize: '12px', color: '#cbd5e1' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="viz-insight">
                <strong>Insight:</strong> Out of {overview.totalPassengers} passengers,{' '}
                <strong>{overview.survivors}</strong> survived ({overview.survivalRate}%) while{' '}
                <strong>{overview.nonSurvivors}</strong> did not survive ({(100 - overview.survivalRate).toFixed(2)}%).
              </div>
            </article>

            {/* 2. Survival by Gender (Grouped Bar Chart) */}
            <article className="glass-card viz-card">
              <div className="viz-card-head">
                <div>
                  <h3>2. Survival by Gender</h3>
                  <p className="viz-subtitle">Grouped comparison of survival counts by sex</p>
                </div>
                <span className="viz-pill">{overview.femaleSurvivalRate}% vs {overview.maleSurvivalRate}%</span>
              </div>

              <div className="viz-canvas">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={survivalByGender} margin={{ top: 10, right: 16, left: -8, bottom: 8 }} barGap={8}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                    <XAxis
                      dataKey="gender"
                      tick={{ fill: '#cbd5e1', fontSize: 12, fontWeight: 600 }}
                      axisLine={{ stroke: 'rgba(148,163,184,0.22)' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#8b9bb4', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      label={{ value: 'Passengers', angle: -90, position: 'insideLeft', fill: '#8b9bb4', fontSize: 11 }}
                    />
                    <Tooltip
                      content={
                        <ChartTooltip
                          extraFormatter={(row) =>
                            row ? (
                              <div className="chart-tooltip-row">
                                <span>Survival Rate</span>
                                <strong style={{ color: '#22d3ee' }}>{row.survivalRate}%</strong>
                              </div>
                            ) : null
                          }
                        />
                      }
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="Survived" fill={CYAN} radius={[7, 7, 0, 0]} maxBarSize={52} />
                    <Bar dataKey="Did Not Survive" fill={PURPLE} radius={[7, 7, 0, 0]} maxBarSize={52} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="viz-insight">
                <strong>Insight:</strong> Female passengers survived at{' '}
                <strong>{overview.femaleSurvivalRate}%</strong> compared to{' '}
                <strong>{overview.maleSurvivalRate}%</strong> for males—nearly a 4× survival advantage.
              </div>
            </article>

            {/* 3. Survival by Passenger Class (Bar Chart) */}
            <article className="glass-card viz-card">
              <div className="viz-card-head">
                <div>
                  <h3>3. Survival by Passenger Class</h3>
                  <p className="viz-subtitle">Socio-economic ticket tier survival gradient</p>
                </div>
                <div className="viz-toggle-group" role="group" aria-label="Passenger class chart view">
                  <button
                    type="button"
                    className={`viz-toggle-btn ${classMetricMode === 'rate' ? 'active' : ''}`}
                    onClick={() => setClassMetricMode('rate')}
                  >
                    Rate %
                  </button>
                  <button
                    type="button"
                    className={`viz-toggle-btn ${classMetricMode === 'counts' ? 'active' : ''}`}
                    onClick={() => setClassMetricMode('counts')}
                  >
                    Counts
                  </button>
                </div>
              </div>

              <div className="viz-canvas">
                <ResponsiveContainer width="100%" height="100%">
                  {classMetricMode === 'rate' ? (
                    <BarChart data={survivalByClass} margin={{ top: 10, right: 16, left: -8, bottom: 8 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                      <XAxis
                        dataKey="shortLabel"
                        tick={{ fill: '#cbd5e1', fontSize: 12, fontWeight: 600 }}
                        axisLine={{ stroke: 'rgba(148,163,184,0.22)' }}
                        tickLine={false}
                      />
                      <YAxis
                        domain={[0, 80]}
                        tickFormatter={(v) => `${v}%`}
                        tick={{ fill: '#8b9bb4', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                        label={{ value: 'Survival Rate (%)', angle: -90, position: 'insideLeft', fill: '#8b9bb4', fontSize: 11 }}
                      />
                      <Tooltip
                        content={
                          <ChartTooltip
                            suffix="%"
                            extraFormatter={(row) =>
                              row ? (
                                <div className="chart-tooltip-row">
                                  <span>Survived / Total</span>
                                  <strong>{row.Survived} / {row.total}</strong>
                                </div>
                              ) : null
                            }
                          />
                        }
                      />
                      <Bar dataKey="survivalRate" name="Survival Rate" radius={[8, 8, 0, 0]} maxBarSize={64}>
                        <Cell fill={CYAN} />
                        <Cell fill={BLUE} />
                        <Cell fill={PURPLE} />
                      </Bar>
                    </BarChart>
                  ) : (
                    <BarChart data={survivalByClass} margin={{ top: 10, right: 16, left: -8, bottom: 8 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                      <XAxis
                        dataKey="shortLabel"
                        tick={{ fill: '#cbd5e1', fontSize: 12, fontWeight: 600 }}
                        axisLine={{ stroke: 'rgba(148,163,184,0.22)' }}
                        tickLine={false}
                      />
                      <YAxis tick={{ fill: '#8b9bb4', fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<ChartTooltip />} />
                      <Legend wrapperStyle={{ fontSize: '12px' }} />
                      <Bar dataKey="Survived" fill={CYAN} radius={[7, 7, 0, 0]} maxBarSize={44} />
                      <Bar dataKey="Did Not Survive" fill={SLATE_BAR} radius={[7, 7, 0, 0]} maxBarSize={44} />
                    </BarChart>
                  )}
                </ResponsiveContainer>
              </div>

              <div className="viz-insight">
                <strong>Insight:</strong> Survival drops steadily by class:{' '}
                <strong>{survivalByClass[0]?.survivalRate}%</strong> (1st),{' '}
                <strong>{survivalByClass[1]?.survivalRate}%</strong> (2nd), and{' '}
                <strong>{survivalByClass[2]?.survivalRate}%</strong> (3rd Class).
              </div>
            </article>

            {/* 4. Age Distribution (Histogram) */}
            <article className="glass-card viz-card">
              <div className="viz-card-head">
                <div>
                  <h3>4. Age Distribution</h3>
                  <p className="viz-subtitle">5-year age bins split by survival outcome</p>
                </div>
                <span className="viz-pill">Median: {overview.medianAge} yrs</span>
              </div>

              <div className="viz-canvas">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={ageHistogram} margin={{ top: 10, right: 16, left: -8, bottom: 8 }} barCategoryGap={2}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                    <XAxis
                      dataKey="bin"
                      tick={{ fill: '#8b9bb4', fontSize: 10 }}
                      interval={1}
                      axisLine={{ stroke: 'rgba(148,163,184,0.22)' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#8b9bb4', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      label={{ value: 'Passengers', angle: -90, position: 'insideLeft', fill: '#8b9bb4', fontSize: 11 }}
                    />
                    <Tooltip
                      content={
                        <ChartTooltip
                          extraFormatter={(row) =>
                            row ? (
                              <div className="chart-tooltip-row">
                                <span>Bin Total</span>
                                <strong>{row.total}</strong>
                              </div>
                            ) : null
                          }
                        />
                      }
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <ReferenceLine
                      x="25–30"
                      stroke="#fb7185"
                      strokeDasharray="4 4"
                      label={{ value: 'Median 28', fill: '#fb7185', fontSize: 10, position: 'top' }}
                    />
                    <Bar dataKey="Did Not Survive" stackId="age" fill={BLUE} />
                    <Bar dataKey="Survived" stackId="age" fill={CYAN} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="viz-insight">
                <strong>Insight:</strong> Passenger ages peak in the <strong>20–35</strong> range (median{' '}
                <strong>{overview.medianAge} yrs</strong>), while children aged <strong>0–5</strong> exhibit elevated survival share.
              </div>
            </article>

            {/* 5. Fare Distribution (Histogram) */}
            <article className="glass-card viz-card">
              <div className="viz-card-head">
                <div>
                  <h3>5. Fare Distribution</h3>
                  <p className="viz-subtitle">Ticket fare histogram (£50 uniform bins)</p>
                </div>
                <span className="viz-pill">Median: £{overview.medianFare} | Max: £{overview.maxFare}</span>
              </div>

              <div className="viz-canvas">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={fareHistogram} margin={{ top: 10, right: 16, left: -8, bottom: 16 }} barCategoryGap={2}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                    <XAxis
                      dataKey="bin"
                      tick={{ fill: '#8b9bb4', fontSize: 10 }}
                      angle={-25}
                      textAnchor="end"
                      interval={0}
                      axisLine={{ stroke: 'rgba(148,163,184,0.22)' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#8b9bb4', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      label={{ value: 'Passengers', angle: -90, position: 'insideLeft', fill: '#8b9bb4', fontSize: 11 }}
                    />
                    <Tooltip
                      content={
                        <ChartTooltip
                          extraFormatter={(row) =>
                            row ? (
                              <div className="chart-tooltip-row">
                                <span>Total in Bin</span>
                                <strong>{row.total}</strong>
                              </div>
                            ) : null
                          }
                        />
                      }
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="Did Not Survive" stackId="fare" fill={PURPLE} />
                    <Bar dataKey="Survived" stackId="fare" fill={CYAN} radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="viz-insight">
                <strong>Insight:</strong> Heavily right-skewed—most tickets fall under <strong>£50</strong> (median{' '}
                <strong>£{overview.medianFare}</strong>), while high-fare luxury tickets (up to <strong>£{overview.maxFare}</strong>) show strong survival.
              </div>
            </article>

            {/* 6. Family Size Analysis (Bar Chart) */}
            <article className="glass-card viz-card">
              <div className="viz-card-head">
                <div>
                  <h3>6. Family Size Analysis</h3>
                  <p className="viz-subtitle">Survival distribution across engineered family_size</p>
                </div>
                <span className="viz-pill">Family {overview.familySurvivalRate}% vs Solo {overview.soloSurvivalRate}%</span>
              </div>

              <div className="viz-canvas">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={familySizeAnalysis} margin={{ top: 10, right: 16, left: -8, bottom: 8 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" vertical={false} />
                    <XAxis
                      dataKey="label"
                      tick={{ fill: '#cbd5e1', fontSize: 11 }}
                      axisLine={{ stroke: 'rgba(148,163,184,0.22)' }}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fill: '#8b9bb4', fontSize: 11 }}
                      axisLine={false}
                      tickLine={false}
                      label={{ value: 'Passengers', angle: -90, position: 'insideLeft', fill: '#8b9bb4', fontSize: 11 }}
                    />
                    <Tooltip
                      content={
                        <ChartTooltip
                          extraFormatter={(row) =>
                            row ? (
                              <div className="chart-tooltip-row">
                                <span>Survival Rate</span>
                                <strong style={{ color: '#22d3ee' }}>{row.survivalRate}%</strong>
                              </div>
                            ) : null
                          }
                        />
                      }
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    <Bar dataKey="Survived" fill={CYAN} radius={[6, 6, 0, 0]} maxBarSize={32} />
                    <Bar dataKey="Did Not Survive" fill={BLUE} radius={[6, 6, 0, 0]} maxBarSize={32} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="viz-insight">
                <strong>Insight:</strong> Small families (sizes <strong>2–4</strong>) had higher survival odds than solo passengers (<strong>{overview.soloSurvivalRate}%</strong>) or large families (5+).
              </div>
            </article>

            {/* 7. Missing Values (Horizontal Bar Chart) */}
            <article className="glass-card viz-card eda-chart-span-2">
              <div className="viz-card-head">
                <div>
                  <h3>7. Missing Values Analysis</h3>
                  <p className="viz-subtitle">
                    {missingMode === 'raw'
                      ? 'Pre-cleaning raw Titanic missingness (%) that guided imputation & column removal'
                      : 'Live missingness audit across all 16 columns in titanic_clean.csv'}
                  </p>
                </div>
                <div className="viz-toggle-group" role="group" aria-label="Missing values view">
                  <button
                    type="button"
                    className={`viz-toggle-btn ${missingMode === 'raw' ? 'active' : ''}`}
                    onClick={() => setMissingMode('raw')}
                  >
                    Pre-Cleaning (%)
                  </button>
                  <button
                    type="button"
                    className={`viz-toggle-btn ${missingMode === 'cleaned' ? 'active' : ''}`}
                    onClick={() => setMissingMode('cleaned')}
                  >
                    Cleaned CSV (Live)
                  </button>
                </div>
              </div>

              <div className="viz-canvas" style={{ height: missingMode === 'raw' ? 230 : 340 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={missingData}
                    layout="vertical"
                    margin={{ top: 8, right: 32, left: 28, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" horizontal={false} />
                    <XAxis
                      type="number"
                      domain={[0, missingMode === 'raw' ? 100 : 10]}
                      tickFormatter={(v) => `${v}%`}
                      tick={{ fill: '#8b9bb4', fontSize: 11 }}
                      axisLine={{ stroke: 'rgba(148,163,184,0.22)' }}
                      tickLine={false}
                    />
                    <YAxis
                      type="category"
                      dataKey="column"
                      width={110}
                      tick={{ fill: '#e2e8f0', fontSize: 12, fontWeight: 600 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      content={
                        <ChartTooltip
                          suffix="%"
                          extraFormatter={(row) =>
                            row ? (
                              <div className="chart-tooltip-row">
                                <span>Missing Rows</span>
                                <strong>{row.missingCount}</strong>
                              </div>
                            ) : null
                          }
                        />
                      }
                    />
                    <Bar
                      dataKey="missingPct"
                      name="Missing Values (%)"
                      radius={[0, 8, 8, 0]}
                      maxBarSize={28}
                    >
                      {missingData.map((entry, idx) => (
                        <Cell
                          key={entry.column}
                          fill={idx === 0 ? PURPLE : idx === 1 ? BLUE : CYAN}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              <div className="viz-insight">
                <strong>Insight:</strong> Raw data contained <strong>77.1%</strong> missing values in <code>Cabin</code> (dropped),{' '}
                <strong>19.9%</strong> in <code>Age</code> (median imputed at 28.0), and <strong>0.2%</strong> in <code>Embarked</code> (mode imputed)—resulting in{' '}
                <strong>0% missing values</strong> in the live cleaned CSV.
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
