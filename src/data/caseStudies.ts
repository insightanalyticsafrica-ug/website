// Research projects. Each entry creates a card in the home page's Research section and its own
// page at /case-studies/<slug>/ (the URL keeps the old "case-studies" name so shared links still
// work). Numbers and abstracts must match the final source paper exactly.

import type { ImageMetadata } from "astro";
import kampalaSkyline from "../assets/studies/kampala-skyline.jpg";
import motherBabyNet from "../assets/studies/mother-baby-bed-net.jpg";
import lungsIllustration from "../assets/studies/lungs-illustration.jpg";
import indoorSpraying from "../assets/studies/indoor-spraying.jpg";

export type Banner = "sky" | "deep" | "violet" | "gold";

/** A picture for the card banner, the page header and the share image. */
export type StudyImage = {
  src: ImageMetadata;
  alt: string;
  /** CSS object-position: which part stays in view when the picture is cropped to a banner. */
  position?: string;
};

export type CaseStudy = {
  slug: string;
  /** Small label on the card banner and above the page title. */
  category: string;
  /** Full formal title, shown on the project page. */
  title: string;
  /** Short, plain-language headline for the home page card. */
  cardTitle: string;
  /** Two or three plain sentences; also the page's search description. */
  summary: string;
  /** Methods and tools, shown as small tags. */
  tags: string[];
  /** Colour of the card's banner, used when there is no image (and behind it while it loads). */
  banner: Banner;
  image?: StudyImage;
  authors: string[];
  /** Where it appeared, e.g. "BMC Public Health (2026) 26:3703". */
  source: string;
  /** True for peer-reviewed journal articles; counted in the home page stats. */
  peerReviewed: boolean;
  links: { label: string; href: string }[];
  studyArea: string;
  population: string;
  design: string;
  institutions: string;
  metrics: { value: string; label: string }[];
  /** The abstract, word for word, one entry per heading. */
  abstract: { heading: string; body: string }[];
  /** Note shown under the abstract, e.g. its licence. */
  abstractNote?: string;
  /** One plain-language paragraph on what the findings mean in practice. */
  takeaway: string;
};

const journalNote =
  "Abstract reproduced from the published open-access article under its Creative Commons licence (CC BY-NC-ND 4.0).";

export const caseStudies: CaseStudy[] = [
  {
    slug: "climate-air-quality-respiratory-disease-kampala",
    category: "Climate & health · Kampala",
    title: "A spatio-temporal modelling of climate variability on respiratory disease morbidity in Kampala city, Uganda",
    cardTitle: "How air pollution and climate shape respiratory disease across Kampala",
    summary:
      "Across Kampala's five divisions, fine particulate air pollution (PM2.5) and location were the main drivers of asthma, COPD and pneumonia cases from 2021 to 2024. Pneumonia peaked in the rainy seasons.",
    tags: ["Spatio-temporal GAM", "R", "DHIS2", "Air quality"],
    banner: "sky",
    image: {
      src: kampalaSkyline,
      alt: "Kampala city centre seen from above: office towers, busy streets and a hazy sky",
      position: "50% 35%",
    },
    authors: [
      "Fiona Agweng",
      "Lynn Atuyambe",
      "Charles Natuhamya",
      "Nazarius Mbona Tumwesigye",
      "Phiona Milly Nabirye",
      "Edward Ikoona",
      "Samuel Munyole",
      "Nancy Kissa Chemutai",
      "Tilahun Asena",
      "Simon Kasasa",
    ],
    source: "BMC Public Health (2026) 26:3703",
    peerReviewed: true,
    links: [
      { label: "Read the paper", href: "https://doi.org/10.1186/s12889-026-28909-6" },
      {
        label: "ResearchGate",
        href: "https://www.researchgate.net/publication/413644151_A_spatio-temporal_modelling_of_climate_variability_on_respiratory_disease_morbidity_in_Kampala_city_Uganda",
      },
    ],
    studyArea: "The five divisions of Kampala City, Uganda",
    population: "89,253 respiratory disease cases reported through DHIS2, 2021–2024",
    design: "Retrospective ecological study using spatio-temporal generalised additive models",
    institutions:
      "Makerere University School of Public Health · Uganda Youth Development Link · University of the Witwatersrand",
    metrics: [
      { value: "89,253", label: "respiratory cases analysed" },
      { value: "5", label: "city divisions, 2021–2024" },
      { value: "93.3%", label: "deviance explained, asthma model" },
      { value: "65%", label: "of cases were pneumonia" },
    ],
    abstract: [
      {
        heading: "Background",
        body: "Climate variability and ambient air pollution are increasingly recognised as important determinants of respiratory disease morbidity, particularly in rapidly urbanising cities in sub-Saharan Africa. However, evidence on their combined spatial and temporal effects remains limited in Uganda.",
      },
      {
        heading: "Objectives",
        body: "The study aimed to assess the influence of climatic variability and ambient air pollution on the spatio-temporal distribution of respiratory disease morbidity in Kampala City between 2021 and 2024.",
      },
      {
        heading: "Methods",
        body: "A retrospective ecological study was conducted using monthly aggregated respiratory disease data obtained from the Ministry of Health District Health Information System (DHIS2) from 2021–2024. Climate variables were obtained through the Health Information Systems Program (HISP) Uganda, while PM2.5 data were obtained from AirQo. Spatio-temporal Generalized Additive Models (ST-GAMs) with a negative binomial distribution were fitted to assess nonlinear environmental effects while accounting for spatial and temporal variation and population size.",
      },
      {
        heading: "Results",
        body: "A total of 89,253 respiratory disease cases were reported during the study period, comprising 65% pneumonia, 23% asthma, and 12% COPD. The ST-GAM explained 93.3%, 72.1%, and 87.3% of the deviance for asthma, COPD, and pneumonia, respectively. Significant spatial clustering of respiratory diseases was observed across Kampala, particularly in Central, Makindye, and Kawempe divisions. PM2.5 showed a significant nonlinear association with asthma (edf = 4.52, p = 0.019), while the spatial effect remained highly significant across all disease models (edf ≈ 4, p < 0.001). COPD exhibited significant spatial and temporal variation, with disease burden increasing from 2022 onwards, whereas pneumonia peaked during the rainy seasons and asthma showed significant seasonal variation.",
      },
      {
        heading: "Conclusion",
        body: "Ambient PM2.5 and spatial variation were the primary drivers of respiratory disease morbidity in Kampala.",
      },
    ],
    abstractNote: journalNote,
    takeaway:
      "Air quality, not just weather, drives respiratory illness in Kampala, and the burden is concentrated in particular divisions. Monitoring PM2.5 alongside health data lets city and health authorities target clean-air measures and prepare clinics in the divisions and seasons where cases rise.",
  },
  {
    slug: "infant-malaria-recurrence-busia",
    category: "Public health · Busia, Uganda",
    title:
      "Clinical malaria recurrence and associated factors in infancy following IPTp-DP versus IPTp-SP in Busia, Uganda; a secondary analysis using the Conditional Frailty model",
    cardTitle: "Why maternal education matters more than drug choice for infant malaria",
    summary:
      "Following 640 infants for a year, we found that the malaria prevention drug their mothers took in pregnancy (IPTp-DP or IPTp-SP) made no significant difference to repeat malaria. Maternal education, maternal age and distance to a health facility did.",
    tags: ["Survival analysis", "Conditional frailty model", "Trial data"],
    banner: "deep",
    image: {
      src: motherBabyNet,
      alt: "A mother smiling at her baby on a bed under a blue mosquito net",
      position: "30% 25%",
    },
    authors: [
      "Edward Ikoona",
      "Adoke Yeka",
      "Charles Natuhamya",
      "Samuel Munyole",
      "Fiona Agweng",
      "Paul Mubiri",
      "Josephine Tumuhamye",
      "John Ssenkusu",
    ],
    source: "Malaria Journal (2026) 25:335",
    peerReviewed: true,
    links: [
      { label: "Read the paper", href: "https://doi.org/10.1186/s12936-026-06025-5" },
      {
        label: "ResearchGate",
        href: "https://www.researchgate.net/publication/408271846_Clinical_malaria_recurrence_and_associated_factors_in_infancy_following_IPTp-DP_versus_IPTp-SP_in_Busia_Uganda_a_secondary_analysis_using_the_Conditional_Frailty_model",
      },
    ],
    studyArea: "Busia District, Uganda",
    population: "640 infants born to women in the PROMOTE trial, followed for 12 months",
    design: "Secondary analysis using a conditional frailty model",
    institutions:
      "Makerere University School of Public Health · Infectious Diseases Research Collaboration (IDRC) · Infectious Diseases Institute, Makerere University",
    metrics: [
      { value: "640", label: "infants followed for a year" },
      { value: "997", label: "malaria episodes" },
      { value: "HR 0.94", label: "DP vs SP, not significant" },
      { value: "48%", label: "lower hazard, mothers with higher education" },
    ],
    abstract: [
      {
        heading: "Background",
        body: "In sub-Saharan Africa, malaria remains a leading cause of morbidity and mortality in children under five. Recurrent malaria not only increases the risk of severe anaemia and developmental delays in infants, but also presents unique challenges for statistical modelling, as episodes are often correlated. Studies have explored malaria dynamics in infants but gaps remain in contextualizing specific risk factors and how they influence malaria recurrence using appropriate modelling techniques that account for correlation. This study compared malaria recurrence among study infants and explored associated risk factors.",
      },
      {
        heading: "Methods",
        body: "This was a secondary analysis of data from the PROMOTE trial conducted in Busia district, Uganda. A total of 640 infants born to women who received IPTp-DP or IPTp-SP were followed-up for 12 months. These infants experienced a total of 997 malaria episodes. To also assess dependence in malaria episodes and between-infant heterogeneity, the conditional frailty model was used. The PWP-gap time and Frailty only models were used to confirm the true underlying type of event dependence.",
      },
      {
        heading: "Results",
        body: "IPTp-DP was associated with a modest but non-statistically significant reduction in recurrent malaria hazard compared with IPTp-SP (HR = 0.94, 95% CI 0.82–1.07). Compared with infants whose mothers had no education, infants born to mothers with primary, secondary and higher education had 21%, 42%, and 48% lower hazards of malaria recurrence. Infants whose mothers were 30–45 years had a 28% lower hazard of malaria recurrence compared to those of mothers 16–19 years (HR = 0.72, 95% CI 0.53–0.97). Multigravida mothers had 36% increased hazard of malaria recurrence in their infants compared with primi-gravida mothers (HR = 1.36, 95% CI 1.02–1.80). Infants living 3–5 km from a health facility had 40% greater hazard of malaria recurrence compared with infants in less than 1km (HR = 1.40, 95% CI 1.11–1.77). Malaria episodes were correlated but there was weak non-statistically significant evidence of residual between-infant heterogeneity.",
      },
      {
        heading: "Conclusions",
        body: "Compared with IPTp-SP, IPTp-DP did not significantly reduce malaria recurrence in infants. Maternal education, maternal age, and distance to health center were associated with the hazard of malaria recurrence in infants. Recurrent malaria episodes were correlated, with evidence of event dependence across successive episodes.",
      },
    ],
    abstractNote: journalNote,
    takeaway:
      "Switching the pregnancy drug alone will not stop repeat malaria in infants. Programmes get more from reaching less-educated and younger mothers and families who live far from a health facility, and analysts should use models that allow for one episode raising the risk of the next.",
  },
  {
    slug: "tb-prediction-machine-learning-mulago",
    category: "Machine learning · Kampala",
    title:
      "Evaluating machine learning algorithms for predicting tuberculosis cases in Mulago National Referral Hospital: a comparative analysis of logistic regression, decision trees, random forests and gradient boosting models",
    cardTitle: "Which machine-learning model should a hospital trust to flag TB early?",
    summary:
      "We compared four machine-learning models on 529 patient records. Logistic regression gave the best and most stable results (F1-score 78%) and its reasoning can be shown to clinicians. Male sex and urban residence were the main predictors.",
    tags: ["Logistic regression", "Random forest", "XGBoost", "SMOTE"],
    banner: "violet",
    image: {
      src: lungsIllustration,
      alt: "Illustration of human lungs glowing orange against a dark blue background",
      position: "50% 40%",
    },
    authors: ["Ekiru Ernest Ochepa"],
    source: "Research project, Makerere University School of Public Health, 2025",
    peerReviewed: false,
    links: [],
    studyArea: "Mulago National Referral Hospital, Kampala, Uganda",
    population: "529 patient records from the TB Unit Register, financial year 2023/24",
    design: "Retrospective cross-sectional study comparing four supervised machine-learning models",
    institutions: "Makerere University School of Public Health",
    metrics: [
      { value: "529", label: "patient records" },
      { value: "4", label: "models compared" },
      { value: "78%", label: "F1-score, logistic regression" },
      { value: "1.45", label: "adjusted odds ratio, male sex" },
    ],
    abstract: [
      {
        heading: "Introduction",
        body: "Tuberculosis (TB) remains a major public health concern in Uganda, where TB detection rates remain poor, with a significant proportion of cases going undiagnosed or diagnosed late. Machine learning offers an opportunity to use routinely collected clinical and demographic data to support TB prediction and risk stratification. This study evaluated the predictive performance of four supervised machine learning algorithms and identified important predictors of TB disease among patients attending Mulago National Referral Hospital.",
      },
      {
        heading: "Methods",
        body: "A retrospective cross-sectional study was conducted using 529 patient records extracted from the TB Unit Register for the 2023/24 financial year. The data was divided into training (70%), validation (15%), and testing (15%) subsets using stratified sampling. Feature selection incorporated bivariate analysis and Recursive Feature Elimination. Because TB-positive cases represented the minority class, Synthetic Minority Oversampling Technique (SMOTE) was applied to the training data. Logistic Regression, Decision Tree, Random Forest, and XGBoost models were trained and tuned using grid-search procedures. Model performance was assessed using accuracy, precision, recall, F1-score, and AUC. F1-score was prioritized for model selection because of class imbalance. Predictor importance was assessed across models while adjusted odds ratios were estimated for Logistic Regression.",
      },
      {
        heading: "Findings",
        body: "All models achieved moderately good performance during testing. Logistic Regression achieved higher F1-score (78%) and demonstrated a stable and generalizable performance, followed by Random Forest (76%), XGBoost (75%), and Decision Tree (72%). Logistic Regression identified male sex (AOR=1.45; 95% CI: 1.17-1.80) and urban residence (AOR=1.43; 95% CI: 1.15-1.77) as important predictors. HIV-positive status and treatment completed were the most influential predictors in the Decision Tree, Random Forest, and XGBoost models. The difference in predictors identified by the models suggests that class imbalance and model structure can influence both predictive performance and the features identified as important.",
      },
      {
        heading: "Conclusion",
        body: "All four models demonstrated moderate to good predictive performance, although their performance differed between validation and independent testing. Logistic Regression provided the better performance, while ensemble methods captured more complex relationships in the data. The findings highlight the importance of addressing class imbalance and evaluating models on independent data when developing TB prediction tools for routine clinical and public health applications.",
      },
    ],
    takeaway:
      "The most complex model is not always the best one for a hospital. A simpler model that holds up on new patients, and whose reasoning clinicians can check, is easier to trust and to build into routine records to flag patients for early TB testing.",
  },
  {
    slug: "uganda-malaria-spatio-temporal-ml",
    category: "Disease modelling · Uganda",
    title:
      "Risk factors and regional prevalence of malaria in children under five in Uganda, with scenarios for indoor spraying and housing",
    cardTitle: "Where indoor spraying and better housing would cut child malaria in Uganda",
    summary:
      "Using the national Malaria Indicator Survey and satellite data, we found that indoor spraying and finished roofs go with less malaria in young children. In our transmission model, spraying 90% of children brought transmission below 1 in 12 of 15 regions.",
    tags: ["Survey-weighted regression", "Google Earth Engine", "Transmission model"],
    banner: "gold",
    image: {
      src: indoorSpraying,
      alt: "A spray operator in protective gear spraying insecticide on the wall of a mud-walled, grass-thatched home",
      position: "60% 30%",
    },
    authors: ["Ekiru Ernest Ochepa"],
    source: "Research project, CoRE AI, December 2026",
    peerReviewed: false,
    links: [
      {
        label: "View the code",
        href: "https://github.com/Vivid-Insights/human-agentic-data-analysis/tree/uganda-malaria",
      },
    ],
    studyArea: "All 15 regions of Uganda",
    population: "7,049 children aged 0–59 months tested in the 2018–19 Uganda Malaria Indicator Survey",
    design: "Survey-weighted logistic regression, coverage scenarios and a child–mosquito transmission model",
    institutions:
      "Cluster of Research Excellence in Artificial Intelligence (CoRE AI) · Uppsala University and Makerere University",
    metrics: [
      { value: "7,049", label: "children tested" },
      { value: "9.1%", label: "national prevalence" },
      { value: "34.4%", label: "prevalence in Karamoja" },
      { value: "12 of 15", label: "regions below R = 1 with 90% spraying" },
    ],
    abstract: [
      {
        heading: "Introduction",
        body: "Malaria kills mostly young children in Africa. Earlier work has found lower odds of infection in children living in modern houses, and more malaria in Uganda after indoor spraying stopped, but how much wider spraying or better housing would lower malaria in each of Uganda's regions, given where they stand today, is what we set out to estimate.",
      },
      {
        heading: "Methods",
        body: "We used the 2018–19 Uganda Malaria Indicator Survey, linked to satellite measures of each survey cluster's surroundings, to ask which factors are most strongly associated with infection in children under five, how prevalence differs between regions, and how it would change if more homes were sprayed or had finished roofs. We estimated the associations with a logistic regression and regional prevalence with the survey's sampling weights. We answered the last question by applying the survey's associations to each region, and with a model of transmission between children and mosquitoes matched to each region's prevalence, which we also compared with a recorded resurgence after spraying stopped.",
      },
      {
        heading: "Findings",
        body: "In 7,049 children (784 positive), the factors most strongly associated with infection after age were household wealth (richest against poorest quintile, adjusted odds ratio 0.09, 95% CI 0.04–0.20), indoor spraying (0.23, 0.13–0.39) and a finished roof (0.34, 0.22–0.52). Prevalence was 9.1% (7.4–11.0) across the 15 regions and highest in Karamoja (34.4%, 25.8–44.3) and West Nile (22.0%, 17.3–27.5), which also had the least spraying and the fewest finished roofs. Raising spraying to 90% of children and finished roofs to the national share lowered prevalence in the scenarios to 2.8% (range 2.0–4.4), with the largest falls in Karamoja, West Nile and Busoga. In the transmission model, spraying 90% of children brought the reproduction number below 1 in 12 of the 15 regions, while raising finished roofs alone did not. The model is calibrated from prevalence alone, and when spraying stopped in Lango it gave a 1.6-fold rise in new infections, against the 5.2-fold rise in clinic cases recorded there after spraying stopped in 2014.",
      },
      {
        heading: "Conclusion",
        body: "Spraying and finished housing go with less malaria in Ugandan children, and the regions with the most malaria have the least of both. The direction of the gain from wider coverage is clearer than its size or speed.",
      },
    ],
    takeaway:
      "The regions with the most child malaria, Karamoja and West Nile above all, also have the least indoor spraying and the fewest finished roofs. That points to where wider spraying would do the most good, while the model is honest that the size and speed of the gain are less certain than its direction.",
  },
];
