
export const profile = {
  name: "Krishna Lahoti",
  email: "krishnalahoti2004@gmail.com",
  linkedin: "https://www.linkedin.com/in/krishnalahoti/",
  github: "https://github.com/avgphoenixguy",
  introduction:
    "I study Economics and Electrical & Electronics Engineering at BITS Pilani, Goa. I have worked in credit risk and product analytics, and build projects in financial research, valuation and data analysis.",
};

export const experience = [
  {
    company: "Fusion Finance Ltd.",
    role: "Credit Risk Intern",
    period: "Jul 2026 - Present",
    location: "Gurugram, India",
    points: [
      "Built Python and API-based workflows combining external climate indicators with portfolio and disbursement data for risk monitoring.",
      "Developed rolling four-week and EWMA-based indicators to analyse deviations, persistence and recency in risk signals.",
      "Analysed loan-level exposures and multiple-lending patterns, and improved data quality through reconciliation and identifier validation.",
      "Conducted peer benchmarking and quantitative credit analysis to support management discussions on emerging portfolio risks.",
    ],
  },
  {
    company: "eShipz.com",
    role: "Product & Operations Analytics Intern",
    period: "May 2024 - Jul 2024",
    location: "Bengaluru, India",
    points: [
      "Analysed reverse-logistics and returns data to identify cost drivers, operational bottlenecks and margin leakage.",
      "Built KPI and unit-economics frameworks to assess cost efficiency, turnaround time and process performance.",
      "Mapped operational workflows, developed wireframes and proposed improvements with cross-functional teams.",
    ],
  },
  {
    company: "Independent Equity Research & Investing",
    role: "Independent Research",
    period: "Aug 2023 - Present",
    location: "",
    points: [
      "Researched companies across industries using financial statements, earnings trends, sector dynamics and macroeconomic drivers.",
      "Developed investment theses and valuation views, and monitored portfolio performance against the NIFTY 50.",
    ],
  },
];

export const projects = [
  {
    title: "FundLens - Mutual Fund Research Studio",
    category: "FINTECH",
    description:
      "A mutual fund research platform for scheme discovery, rolling-return analysis, risk metrics, fund comparison and portfolio overlap analysis.",
    stack: "Next.js · TypeScript · AMFI data",
    links: [
      {
        label: "Live website",
        href: "https://fundlens.krishnalahoti2004.workers.dev/",
      },
      {
        label: "GitHub",
        href: "https://github.com/avgphoenixguy/fundlens",
      },
    ],
  },
  {
    title: "Stock Forecast & Backtesting Lab",
    category: "QUANTITATIVE FINANCE",
    description:
      "A Python-based forecasting and backtesting platform. Compares nine forecasting approaches and an ensemble, evaluates prediction errors and tests trading strategies after transaction costs.",
    stack: "Python · Pandas · scikit-learn · Streamlit",
    links: [
      {
        label: "Live dashboard",
        href: "https://price-forecast-lab.streamlit.app/",
      },
      {
        label: "GitHub",
        href: "https://github.com/avgphoenixguy/stock-forecast-backtesting-lab",
      },
    ],
  },
  {
    title: "District-Level Drought Analysis",
    category: "RISK ANALYTICS",
    description:
      "A Python tool using India Drought Monitor indicators to classify district-level drought conditions, apply configurable risk-screening rules and export analysis workbooks.",
    stack: "Python · Climate data · Excel",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/avgphoenixguy/cdi-drought",
      },
    ],
  },
  {
    title: "Groww User Base Analysis",
    category: "PRODUCT ANALYTICS",
    description:
      "Analysed a 10,000-user dataset across five linked product and order tables. Studied activation, engagement, product participation and monetisation using behavioural analysis and time-based holdout methods.",
    stack: "SQL · Python · User analytics",
    links: [],
  },
  {
    title: "Cryptocurrency Sentiment & Price Modelling",
    category: "MACHINE LEARNING",
    description:
      "Processed over 3.7 million tweets alongside Bitcoin and Ethereum market data. Engineered sentiment, lagged and technical features to study relationships between sentiment, returns and volatility.",
    stack: "Python · NLP · Machine learning",
    links: [],
  },
  {
    title: "Global Tail-Risk Spillovers",
    category: "QUANTITATIVE RESEARCH",
    description:
      "Studied cross-market systemic risk transmission using financial time-series data and LASSO-VAR-BK frequency-domain modelling across different market regimes.",
    stack: "R · Econometrics · Time series",
    links: [],
  },
  {
    title: "ESG-Integrated Six-Factor Asset Pricing Model",
    category: "ASSET PRICING",
    description:
      "Extended the Fama-French Five-Factor model with a Good-minus-Bad ESG factor using NSE 500 equities from 2013 to 2024. Applied LASSO and Double LASSO across 40 univariate and 96 bivariate portfolios.",
    stack: "R · Asset pricing · Econometrics",
    links: [],
  },
  {
    title: "Fertiliser Sector Valuation",
    category: "FINANCIAL MODELLING",
    description:
      "Developed financial projections and valuation models for UPL, Coromandel International and Chambal Fertilisers using three-statement modelling, DCF and relative valuation.",
    stack: "Excel · DCF · WACC · Financial modelling",
    links: [],
  },
];

export const education = {
  institution: "BITS Pilani, K. K. Birla Goa Campus",
  qualification:
    "M.Sc. Economics & B.E. Electrical and Electronics Engineering",
  period: "Expected July 2027",
  cgpa: "7.24 / 10",
  coursework: [
    "Applied Econometrics",
    "Financial Risk Analytics & Management",
    "Derivatives & Risk Management",
    "Business Analysis & Valuation",
    "Security Analysis & Portfolio Management",
    "Financial Management",
  ],
};

export const credentials = [
  {
    label: "CFA Institute Credential",
    status: "CFA Level II Candidate",
    href: "https://credentials.cfainstitute.org/78239492-a0de-4fd4-adf2-534296e386da",
  },
  {
    label: "FRM Part I",
    status: "Cleared",
    href: "https://my.garp.org/DigitalBadgeFRMI?id=003Po00000ttTmmIAE",
  },
  {
    label: "Advanced Trading Algorithms",
    status: "Indian School of Business",
    href: "",
  },
];

export const skills = [
  "Python",
  "R",
  "SQL",
  "Pandas",
  "NumPy",
  "SciPy",
  "scikit-learn",
  "statsmodels",
  "Statistical Modelling",
  "Credit Risk Analysis",
  "Financial Modelling",
  "DCF Valuation",
  "Applied Econometrics",
  "Machine Learning",
  "Backtesting",
  "MS Excel",
  "Bloomberg Terminal",
  "Tableau",
  "Next.js",
  "TypeScript",
  "Git & GitHub",
];
