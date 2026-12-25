import { useEffect, useState } from 'react';
import CleaningSection from './components/CleaningSection';
import EdaSection from './components/EdaSection';
import FeatureImportanceSection from './components/FeatureImportanceSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import KeyInsightsSection from './components/KeyInsightsSection';
import MachineLearningSection from './components/MachineLearningSection';
import Navbar from './components/Navbar';
import OverviewSection from './components/OverviewSection';
import WorkflowSection from './components/WorkflowSection';
import { fetchAndAnalyzeTitanicCsv } from './utils/titanicAnalytics';

export default function App() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    fetchAndAnalyzeTitanicCsv('/data/titanic_clean.csv')
      .then((result) => {
        if (active) {
          setAnalytics(result);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message || 'Unable to parse Titanic dataset.');
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <HeroSection overview={analytics?.overview} />
        <OverviewSection overview={analytics?.overview} />
        <EdaSection analytics={analytics} loading={loading} error={error} />
        <CleaningSection />
        <MachineLearningSection />
        <FeatureImportanceSection />
        <KeyInsightsSection
          overview={analytics?.overview}
          survivalByClass={analytics?.survivalByClass}
        />
        <WorkflowSection />
      </main>
      <Footer />
    </div>
  );
}
