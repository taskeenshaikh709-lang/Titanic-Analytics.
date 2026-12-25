# Titanic Survival Prediction – Dark Mode Analytics Website

Interactive React + Vite dark-mode data science showcase for **Taskeen Shaikh**.

## Features

- Client-side CSV parsing of `public/data/titanic_clean.csv` via **PapaParse**.
- 7 interactive **Recharts** visualizations computed dynamically from the 891-passenger dataset:
  1. Survival distribution (Donut chart)
  2. Survival by gender (Grouped bar chart)
  3. Survival by passenger class (Bar chart)
  4. Age distribution (Histogram)
  5. Fare distribution (Histogram)
  6. Family size analysis (Bar chart)
  7. Missing values analysis (Horizontal bar chart)
- Logistic Regression vs. Random Forest comparison charts (`80.45%` vs `81.01%`).
- Horizontal glowing Feature Importance chart (`Fare`, `Sex_male`, `Age`, `Pclass`, `family_size`).

## Run Locally

```bash
cd portfolio-website
npm install
npm run dev
```

## Build for Production

```bash
npm run build
```
