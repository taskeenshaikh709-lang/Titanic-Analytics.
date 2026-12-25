export const PROJECT_META = {
  title: 'Titanic Survival Prediction',
  fullTitle: 'Titanic Survival Prediction – Data Analysis & Machine Learning',
  subtitle: 'Exploring Passenger Survival Through Data Science & Machine Learning.',
  developer: 'Taskeen Shaikh',
  githubUrl: 'https://github.com/taskeenshaikh709-lang/Titanic-Dataset-EDA',
  linkedinUrl: 'https://www.linkedin.com',
  techStack: ['React.js', 'Vite', 'Recharts', 'PapaParse', 'Lucide Icons', 'Python', 'Scikit-learn', 'Pandas'],
};

export const CLEANING_STEPS = [
  {
    id: 'missing-treatment',
    step: '01',
    title: 'Missing Value Treatment',
    badge: 'Pre-Processing Audit',
    description:
      'Audited raw dataset sparsity across Cabin (77.1%), Age (19.9%), and Embarked (0.2%), eliminating every null entry before training.',
  },
  {
    id: 'age-imputation',
    step: '02',
    title: 'Age Median Imputation',
    badge: 'Median = 28.0 yrs',
    description:
      'Replaced 177 missing Age values using the passenger median (28.0 years) to avoid skewing the central distribution with age outliers.',
  },
  {
    id: 'embarked-imputation',
    step: '03',
    title: 'Embarked Mode Imputation',
    badge: 'Mode = Southampton',
    description:
      'Filled the 2 missing embarkation records with the most frequent port (S), retaining all 891 passengers without row loss.',
  },
  {
    id: 'cabin-removal',
    step: '04',
    title: 'Cabin Column Removal',
    badge: '77.1% Missingness',
    description:
      'Dropped the sparse Cabin column because 687 missing records prevented reliable reconstruction without injecting noise.',
  },
  {
    id: 'family-size',
    step: '05',
    title: 'Family Size Feature Creation',
    badge: 'SibSp + Parch + 1',
    description:
      'Engineered `family_size` by combining siblings/spouses (`SibSp`), parents/children (`Parch`), and the passenger (+1).',
  },
  {
    id: 'is-alone',
    step: '06',
    title: 'Is Alone Feature Creation',
    badge: 'Binary Flag',
    description:
      'Created `is_alone = 1` when `family_size == 1`, capturing the survival gap between solo and accompanied passengers.',
  },
  {
    id: 'one-hot',
    step: '07',
    title: 'One-Hot Encoding',
    badge: '16 Clean Columns',
    description:
      'Converted categorical Gender and Embarked ports into numeric columns (`Sex_female`, `Sex_male`, `Embarked_C`, `Embarked_Q`, `Embarked_S`).',
  },
];

export const MODEL_COMPARISON = [
  {
    model: 'Logistic Regression',
    accuracy: 80.45,
    precision: 78.3,
    recall: 68.1,
    selected: false,
    notes: 'Linear classification baseline trained on 11 features (80:20 split, random_state=42).',
  },
  {
    model: 'Random Forest',
    accuracy: 81.01,
    precision: 77.8,
    recall: 71.0,
    selected: true,
    notes: 'Selected best model—highest accuracy (+0.56%) and stronger survivor recall (+2.9%).',
  },
];

export const MODEL_METRICS_CHART = [
  { metric: 'Accuracy', 'Logistic Regression': 80.45, 'Random Forest': 81.01 },
  { metric: 'Precision', 'Logistic Regression': 78.3, 'Random Forest': 77.8 },
  { metric: 'Recall', 'Logistic Regression': 68.1, 'Random Forest': 71.0 },
];

export const MODEL_ACCURACY_CHART = [
  { model: 'Logistic Regression', accuracy: 80.45 },
  { model: 'Random Forest', accuracy: 81.01 },
];

export const FEATURE_IMPORTANCES = [
  {
    feature: 'Fare',
    importance: 28.42,
    role: 'Ticket fare paid (£) — proxies cabin tier & deck proximity',
  },
  {
    feature: 'Sex_male',
    importance: 24.28,
    role: 'Binary gender encoding — primary demographic survival split',
  },
  {
    feature: 'Age',
    importance: 23.93,
    role: 'Passenger age (median imputed) — prioritizes children & youth',
  },
  {
    feature: 'Pclass',
    importance: 7.89,
    role: 'Socio-economic ticket class (1st, 2nd, 3rd)',
  },
  {
    feature: 'family_size',
    importance: 4.82,
    role: 'Engineered household size aboard (SibSp + Parch + 1)',
  },
];

export const WORKFLOW_STAGES = [
  {
    stage: '01',
    title: 'Dataset',
    detail: '891 Titanic passenger logs with socio-economic and demographic attributes.',
  },
  {
    stage: '02',
    title: 'EDA',
    detail: 'Interactive exploration across gender, class, age, fare, family size, and nulls.',
  },
  {
    stage: '03',
    title: 'Data Cleaning',
    detail: 'Median Age imputation, mode Embarked fill, and Cabin column removal.',
  },
  {
    stage: '04',
    title: 'Feature Engineering',
    detail: 'Engineered `family_size`, `is_alone`, and one-hot encoded categorical variables.',
  },
  {
    stage: '05',
    title: 'Model Training',
    detail: 'Trained Logistic Regression & Random Forest on 11 features (80:20 split).',
  },
  {
    stage: '06',
    title: 'Evaluation',
    detail: 'Selected Random Forest (81.01% accuracy, 77.8% precision, 71.0% recall).',
  },
];
