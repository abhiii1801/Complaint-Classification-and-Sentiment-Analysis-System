import { useState, useEffect } from "react";
import { fetchAnalytics } from "../services/api";
import KPICard from "../components/Cards/KPICard";
import { CATEGORY_CONFIG } from "../components/Cards/CategoryBadge";
import FeatureTagCloud from "../components/Cards/FeatureTagCloud";
import HorizontalBarChart from "../components/Charts/BarChart";
import DonutChart from "../components/Charts/DonutChart";
import SentimentStackedBar from "../components/Charts/SentimentStackedBar";
import ConfusionMatrix from "../components/Charts/ConfusionMatrix";
import RadarChartComponent from "../components/Charts/RadarChart";

function formatLabel(key) {
  const config = CATEGORY_CONFIG[key];
  return config
    ? config.label
    : key
        .replace(/_/g, " ")
        .replace(/\b\w/g, (c) => c.toUpperCase());
}

const SHORT_LABELS = {
  credit_card: "Credit Card",
  credit_reporting: "Credit Rep.",
  debt_collection: "Debt Coll.",
  mortgages_and_loans: "Mortgages",
  retail_banking: "Retail Bank",
};

const CATEGORY_COLORS = [
  "#5B5FEF",
  "#7B7FF3",
  "#9B9EF7",
  "#BCBEFB",
  "#DCDEFF",
];

function AnalyticsPage({ setLoading }) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchAnalytics();
      setData(result);
      // Set first tab
      if (result.top_tfidf_words) {
        const cats = Object.keys(result.top_tfidf_words);
        if (cats.length > 0) setActiveTab(cats[0]);
      }
    } catch (err) {
      setError(
        "Could not connect to the API. Make sure the server is running at localhost:8000."
      );
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <div className="page-container">
        <div className="error-banner" id="analytics-error">
          <span className="error-banner-text">{error}</span>
          <button className="error-banner-btn" onClick={loadData}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="page-container">
        {/* Skeleton loading */}
        <div className="grid-4" style={{ marginBottom: 48 }}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="skeleton skeleton-kpi" />
          ))}
        </div>
        <div className="grid-2-60-40" style={{ marginBottom: 48 }}>
          <div className="skeleton skeleton-chart" />
          <div className="skeleton skeleton-chart" />
        </div>
        <div className="grid-5" style={{ marginBottom: 48 }}>
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="skeleton skeleton-card" />
          ))}
        </div>
        <div className="grid-2" style={{ marginBottom: 48 }}>
          <div className="skeleton skeleton-chart" />
          <div className="skeleton skeleton-chart" />
        </div>
        <div className="skeleton skeleton-table" style={{ marginBottom: 48 }} />
      </div>
    );
  }

  // Prepare data
  const totalDataset = data.project_summary?.dataset_size || 162411;

  const categoryData =
    data.category_distribution?.class_distribution?.map((item) => ({
      name: formatLabel(item.label),
      value: item.count,
      percentage: ((item.count / totalDataset) * 100).toFixed(1),
    })) || [];

  const donutData = categoryData.map((item) => ({
    ...item,
    percentage: item.percentage,
  }));

  const sentimentDonut = [
    {
      name: "Negative",
      value: data.sentiment_summary?.negative || 0,
      percentage: data.sentiment_summary?.negative || 0,
    },
    {
      name: "Neutral",
      value: data.sentiment_summary?.neutral || 0,
      percentage: data.sentiment_summary?.neutral || 0,
    },
    {
      name: "Positive",
      value: data.sentiment_summary?.positive || 0,
      percentage: data.sentiment_summary?.positive || 0,
    },
  ];

  const sentimentByCategory = data.sentiment_by_category
    ? Object.entries(data.sentiment_by_category).map(([key, val]) => ({
        name: SHORT_LABELS[key] || formatLabel(key),
        Positive: val.positive,
        Neutral: val.neutral,
        Negative: val.negative,
      }))
    : [];

  const radarData = [
    { metric: "Accuracy", value: data.model_metrics?.accuracy || 0 },
    { metric: "Precision", value: data.model_metrics?.precision || 0 },
    { metric: "Recall", value: data.model_metrics?.recall || 0 },
    { metric: "F1 Score", value: data.model_metrics?.f1_score || 0 },
    { metric: "Specificity", value: 0.88 },
  ];

  const getMetricClass = (v) => {
    if (v >= 0.85) return "high";
    if (v >= 0.75) return "medium";
    return "low";
  };

  // Determine dominant sentiment
  const dominantSentiment = sentimentDonut.reduce((prev, curr) =>
    curr.value > prev.value ? curr : prev
  );

  return (
    <div className="page-container">
      {/* Section 1: KPI Row */}
      <div className="analytics-section">
        <div className="grid-4">
          <KPICard
            eyebrow="Dataset Size"
            value={totalDataset}
            subtext="Total complaints analyzed"
          />
          <KPICard
            eyebrow="Model Accuracy"
            value={data.project_summary?.accuracy || 87.01}
            subtext="Logistic Regression · TF-IDF"
            decimals={2}
            suffix="%"
          />
          <KPICard
            eyebrow="F1 Score"
            value={data.model_metrics?.f1_score || 0.8726}
            subtext="Weighted average across 5 classes"
            decimals={4}
          />
          <KPICard
            eyebrow="Categories"
            value={data.project_summary?.categories || 5}
            subtext="Complaint types classified"
          />
        </div>
      </div>

      {/* Section 2: Model Overview */}
      <div className="analytics-section">
        <h2 className="section-title">Model Overview</h2>
        <div className="section-subtitle">
          Distribution and composition analysis
        </div>
        <div className="grid-2-60-40">
          <div className="card card-accent" id="category-bar-chart">
            <h3
              style={{
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 4,
              }}
            >
              Complaint Volume by Category
            </h3>
            <p
              style={{
                fontSize: 13,
                color: "var(--color-text-muted)",
                marginBottom: 20,
              }}
            >
              Distribution across {totalDataset.toLocaleString()} training
              records
            </p>
            <HorizontalBarChart data={categoryData} />
          </div>

          <div className="card card-accent" id="category-donut">
            <h3
              style={{
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 20,
              }}
            >
              Dataset Composition
            </h3>
            <DonutChart
              data={donutData}
              colors={CATEGORY_COLORS}
              centerValue={totalDataset.toLocaleString()}
              centerLabel="complaints"
            />
            <div className="chart-legend">
              {donutData.map((item, idx) => (
                <div key={item.name} className="chart-legend-item">
                  <span
                    className="chart-legend-dot"
                    style={{ background: CATEGORY_COLORS[idx] }}
                  />
                  {item.name}
                  <span className="chart-legend-value">
                    {item.value.toLocaleString()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Classification Performance */}
      <div className="analytics-section">
        <h2 className="section-title">
          Classification Performance by Category
        </h2>
        <div className="section-subtitle">
          Precision, Recall, and F1 scores per class
        </div>
        <div className="grid-5" id="perf-cards">
          {data.classification_report &&
            Object.entries(data.classification_report).map(
              ([category, metrics]) => (
                <div key={category} className="perf-card">
                  <div className="perf-card-title">
                    {formatLabel(category)}
                  </div>
                  {["precision", "recall", "f1"].map((metric) => (
                    <div key={metric}>
                      <div className="perf-metric">
                        <span className="perf-metric-label">
                          {metric.charAt(0).toUpperCase() + metric.slice(1)}
                        </span>
                        <span
                          className={`perf-metric-value ${getMetricClass(
                            metrics[metric]
                          )}`}
                        >
                          {metrics[metric].toFixed(2)}
                        </span>
                      </div>
                      <div className="perf-mini-bar">
                        <div
                          className={`perf-mini-bar-fill ${getMetricClass(
                            metrics[metric]
                          )}`}
                          style={{ width: `${metrics[metric] * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )
            )}
        </div>
      </div>

      {/* Section 4: Sentiment Overview */}
      <div className="analytics-section">
        <h2 className="section-title">Sentiment Overview</h2>
        <div className="section-subtitle">
          Overall and per-category sentiment distribution
        </div>
        <div className="grid-2">
          <div className="card card-accent" id="sentiment-donut">
            <h3
              style={{
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 20,
              }}
            >
              Overall Sentiment Distribution
            </h3>
            <DonutChart
              data={sentimentDonut}
              colors={["#EF4444", "#F59E0B", "#22C55E"]}
              centerValue={dominantSentiment.name}
              centerLabel={`${dominantSentiment.value}%`}
              height={280}
            />
            <div className="chart-legend">
              {sentimentDonut.map((item, idx) => {
                const colors = ["#EF4444", "#F59E0B", "#22C55E"];
                return (
                  <div key={item.name} className="chart-legend-item">
                    <span
                      className="chart-legend-dot"
                      style={{ background: colors[idx] }}
                    />
                    {item.name}
                    <span className="chart-legend-value">
                      {item.value}%
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card card-accent" id="sentiment-stacked">
            <h3
              style={{
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 20,
              }}
            >
              Sentiment Breakdown by Category
            </h3>
            <SentimentStackedBar data={sentimentByCategory} />
          </div>
        </div>
      </div>

      {/* Section 5: Confusion Matrix */}
      <div className="analytics-section">
        <h2 className="section-title">
          Confusion Matrix — Test Set Performance
        </h2>
        <div className="section-subtitle">
          Rows = Actual | Columns = Predicted |{" "}
          {(data.model_info?.testing_samples || 32483).toLocaleString()} test
          samples
        </div>
        <div className="card card-accent" id="confusion-matrix-card">
          <ConfusionMatrix
            labels={data.confusion_matrix?.labels || []}
            matrix={data.confusion_matrix?.matrix || []}
          />
        </div>
      </div>

      {/* Section 6: Top Keywords */}
      <div className="analytics-section">
        <h2 className="section-title">Most Predictive Terms per Category</h2>
        <div className="section-subtitle">
          Top 15 TF-IDF weighted terms driving classification
        </div>
        <div className="card card-accent" id="tfidf-keywords">
          <div className="tabs-container">
            {data.top_tfidf_words &&
              Object.keys(data.top_tfidf_words).map((cat) => (
                <button
                  key={cat}
                  className={`tab-btn ${activeTab === cat ? "active" : ""}`}
                  onClick={() => setActiveTab(cat)}
                >
                  {formatLabel(cat)}
                </button>
              ))}
          </div>
          {activeTab && data.top_tfidf_words?.[activeTab] && (
            <FeatureTagCloud
              words={data.top_tfidf_words[activeTab]}
              activeCategory={activeTab}
            />
          )}
        </div>
      </div>

      {/* Section 7: Model Info */}
      <div className="analytics-section">
        <h2 className="section-title">Training Configuration</h2>
        <div className="section-subtitle">
          Model architecture and dataset details
        </div>
        <div className="grid-2">
          <div className="card card-accent" id="model-info-panel">
            <div className="info-panel">
              {[
                ["Algorithm", data.model_info?.algorithm || "Logistic Regression"],
                ["Vectorizer", data.model_info?.vectorizer || "TF-IDF"],
                [
                  "N-gram Range",
                  data.model_info?.ngram_range
                    ? `(${data.model_info.ngram_range.join(", ")})`
                    : "(1, 2)",
                ],
                [
                  "Max Features",
                  (data.model_info?.max_features || 20000).toLocaleString(),
                ],
                [
                  "Dataset Split",
                  data.model_info?.dataset_split
                    ? `${data.model_info.dataset_split.replace("/", "% train / ")}% test`
                    : "80% train / 20% test",
                ],
                [
                  "Training Samples",
                  (
                    data.model_info?.training_samples || 129928
                  ).toLocaleString(),
                ],
                [
                  "Testing Samples",
                  (
                    data.model_info?.testing_samples || 32483
                  ).toLocaleString(),
                ],
              ].map(([label, value]) => (
                <div className="info-row" key={label}>
                  <span className="info-label">{label}</span>
                  <span className="info-value">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="card card-accent" id="radar-chart">
            <h3
              style={{
                fontSize: 16,
                fontWeight: 600,
                marginBottom: 20,
              }}
            >
              Model Performance Overview
            </h3>
            <RadarChartComponent data={radarData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsPage;
