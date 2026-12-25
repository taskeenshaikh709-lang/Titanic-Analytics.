import Papa from 'papaparse';

// Verified pre-cleaning missingness from raw Titanic dataset (reference Missing Data Analysis chart)
export const RAW_MISSING_DATA = [
  { column: 'Cabin', missingPct: 77.1, missingCount: 687, status: 'Dropped' },
  { column: 'Age', missingPct: 19.9, missingCount: 177, status: 'Median Imputed (28.0)' },
  { column: 'Embarked', missingPct: 0.2, missingCount: 2, status: 'Mode Imputed' },
];

function computeMedian(values) {
  if (!values.length) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function computeTitanicAnalytics(rows, fields = []) {
  const totalPassengers = rows.length;
  const columnCount = fields.length || (rows[0] ? Object.keys(rows[0]).length : 0);

  const survivors = rows.filter((r) => Number(r.Survived) === 1).length;
  const nonSurvivors = rows.filter((r) => Number(r.Survived) === 0).length;
  const survivalRate = totalPassengers > 0 ? Number(((survivors / totalPassengers) * 100).toFixed(2)) : 0;

  // 1. Survival Distribution (Donut)
  const survivalDistribution = [
    {
      name: 'Did Not Survive (0)',
      value: nonSurvivors,
      pct: totalPassengers > 0 ? Number(((nonSurvivors / totalPassengers) * 100).toFixed(2)) : 0,
    },
    {
      name: 'Survived (1)',
      value: survivors,
      pct: survivalRate,
    },
  ];

  // 2. Survival by Gender (Grouped Bar)
  const femaleRows = rows.filter((r) => Number(r.Sex_female) === 1 || Number(r.Sex_male) === 0);
  const maleRows = rows.filter((r) => Number(r.Sex_male) === 1);
  const calcGroup = (label, subset) => {
    const surv = subset.filter((r) => Number(r.Survived) === 1).length;
    const nonSurv = subset.length - surv;
    return {
      gender: label,
      Survived: surv,
      'Did Not Survive': nonSurv,
      total: subset.length,
      survivalRate: subset.length ? Number(((surv / subset.length) * 100).toFixed(1)) : 0,
    };
  };
  const survivalByGender = [calcGroup('Female', femaleRows), calcGroup('Male', maleRows)];

  // 3. Survival by Passenger Class (Bar)
  const survivalByClass = [1, 2, 3].map((pclass) => {
    const subset = rows.filter((r) => Number(r.Pclass) === pclass);
    const surv = subset.filter((r) => Number(r.Survived) === 1).length;
    const nonSurv = subset.length - surv;
    return {
      pclass: `Class ${pclass}`,
      shortLabel: `${pclass === 1 ? '1st' : pclass === 2 ? '2nd' : '3rd'} Class`,
      survivalRate: subset.length ? Number(((surv / subset.length) * 100).toFixed(1)) : 0,
      Survived: surv,
      'Did Not Survive': nonSurv,
      total: subset.length,
    };
  });

  // 4. Age Distribution (Histogram in 5-year uniform bins: 0–80)
  const ages = rows.map((r) => Number(r.Age)).filter((v) => Number.isFinite(v));
  const medianAge = Number(computeMedian(ages).toFixed(1));
  const ageBins = Array.from({ length: 16 }, (_, idx) => {
    const min = idx * 5;
    const max = min + 5;
    return {
      bin: `${min}–${max}`,
      min,
      max,
      Survived: 0,
      'Did Not Survive': 0,
      total: 0,
    };
  });
  rows.forEach((r) => {
    const age = Number(r.Age);
    if (!Number.isFinite(age)) return;
    const idx = Math.min(Math.max(Math.floor(age / 5), 0), ageBins.length - 1);
    ageBins[idx].total += 1;
    if (Number(r.Survived) === 1) {
      ageBins[idx].Survived += 1;
    } else {
      ageBins[idx]['Did Not Survive'] += 1;
    }
  });

  // 5. Fare Distribution (Histogram in uniform £50 bins across 0–550)
  const fares = rows.map((r) => Number(r.Fare)).filter((v) => Number.isFinite(v));
  const medianFare = Number(computeMedian(fares).toFixed(2));
  const maxFare = fares.length ? Number(Math.max(...fares).toFixed(2)) : 0;
  const fareBins = Array.from({ length: 11 }, (_, idx) => {
    const min = idx * 50;
    const max = min + 50;
    return {
      bin: `£${min}–${max}`,
      min,
      max,
      Survived: 0,
      'Did Not Survive': 0,
      total: 0,
    };
  });
  rows.forEach((r) => {
    const fare = Number(r.Fare);
    if (!Number.isFinite(fare)) return;
    const idx = Math.min(Math.max(Math.floor(fare / 50), 0), fareBins.length - 1);
    fareBins[idx].total += 1;
    if (Number(r.Survived) === 1) {
      fareBins[idx].Survived += 1;
    } else {
      fareBins[idx]['Did Not Survive'] += 1;
    }
  });

  // 6. Family Size Analysis (Bar)
  const familyMap = new Map();
  rows.forEach((r) => {
    const size = Number(r.family_size ?? Number(r.SibSp || 0) + Number(r.Parch || 0) + 1);
    if (!Number.isFinite(size)) return;
    if (!familyMap.has(size)) {
      familyMap.set(size, { size, Survived: 0, 'Did Not Survive': 0, total: 0 });
    }
    const entry = familyMap.get(size);
    entry.total += 1;
    if (Number(r.Survived) === 1) entry.Survived += 1;
    else entry['Did Not Survive'] += 1;
  });
  const familySizeAnalysis = Array.from(familyMap.values())
    .sort((a, b) => a.size - b.size)
    .map((item) => ({
      ...item,
      label: item.size === 1 ? '1 (Solo)' : `${item.size}`,
      survivalRate: item.total ? Number(((item.Survived / item.total) * 100).toFixed(1)) : 0,
    }));

  // 7. Missing Values Audit on Cleaned CSV (Horizontal Bar)
  const cleanedMissingAudit = fields.map((col) => {
    const missingCount = rows.reduce((acc, row) => {
      const val = row[col];
      const isMissing = val === null || val === undefined || val === '' || (typeof val === 'number' && Number.isNaN(val));
      return acc + (isMissing ? 1 : 0);
    }, 0);
    return {
      column: col,
      missingCount,
      missingPct: totalPassengers > 0 ? Number(((missingCount / totalPassengers) * 100).toFixed(2)) : 0,
    };
  });

  const soloRows = rows.filter((r) => Number(r.is_alone) === 1);
  const accompaniedRows = rows.filter((r) => Number(r.is_alone) === 0);
  const soloSurvivalRate = soloRows.length
    ? Number(((soloRows.filter((r) => Number(r.Survived) === 1).length / soloRows.length) * 100).toFixed(1))
    : 0;
  const familySurvivalRate = accompaniedRows.length
    ? Number(((accompaniedRows.filter((r) => Number(r.Survived) === 1).length / accompaniedRows.length) * 100).toFixed(1))
    : 0;

  return {
    overview: {
      totalPassengers,
      columnCount,
      survivors,
      nonSurvivors,
      survivalRate,
      medianAge,
      medianFare,
      maxFare,
      femaleSurvivalRate: survivalByGender[0].survivalRate,
      maleSurvivalRate: survivalByGender[1].survivalRate,
      soloSurvivalRate,
      familySurvivalRate,
    },
    survivalDistribution,
    survivalByGender,
    survivalByClass,
    ageHistogram: ageBins,
    fareHistogram: fareBins,
    familySizeAnalysis,
    cleanedMissingAudit,
    rawMissingAudit: RAW_MISSING_DATA,
  };
}

export async function fetchAndAnalyzeTitanicCsv(csvPath = '/data/titanic_clean.csv') {
  const response = await fetch(csvPath);
  if (!response.ok) {
    throw new Error(`Unable to fetch ${csvPath} (HTTP ${response.status})`);
  }
  const csvText = await response.text();

  const parsed = Papa.parse(csvText, {
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true,
  });

  if (parsed.errors && parsed.errors.length > 0 && parsed.data.length === 0) {
    throw new Error(parsed.errors[0].message || 'Failed to parse titanic_clean.csv');
  }

  return computeTitanicAnalytics(parsed.data, parsed.meta.fields || []);
}
