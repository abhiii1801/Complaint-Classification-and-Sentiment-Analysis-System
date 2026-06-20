# Complaint Classification & Sentiment Analysis System

An end-to-end NLP application that automatically classifies customer complaints into financial service categories and performs sentiment analysis on complaint text.

The system combines traditional Machine Learning (TF-IDF + Logistic Regression) with sentiment analysis to provide actionable insights from customer complaints through an interactive analytics dashboard.

---

## Project Demo

### Analytics Dashboard

![Dashboard](assets/dashboard-overview.png)

### Sentiment Analysis

![Sentiment](assets/sentiment-analysis.png)

### Confusion Matrix

![Confusion Matrix](assets/confusion-matrix.png)

### NLP Feature Insights

![TFIDF](assets/tfidf-insights.png)

### Complaint Prediction Result

![Result](assets/prediction-result.png)

---


## Project Overview

Financial institutions receive thousands of customer complaints every day.

Manually categorizing and analyzing these complaints is time-consuming and expensive.

This project automatically:

- Classifies complaints into predefined financial categories
- Detects customer sentiment
- Provides interactive analytics dashboards
- Visualizes model performance and dataset insights
- Supports real-time complaint prediction through a web interface

The project was built using classical NLP techniques and machine learning models trained on real-world financial complaint data.


## Dataset

Source: CFPB Consumer Complaint Dataset

After preprocessing and filtering:

| Metric | Value |
|---------|---------|
| Total Complaints | 162,411 |
| Categories | 5 |
| Train Samples | 129,928 |
| Test Samples | 32,483 |

### Categories

- Credit Reporting
- Debt Collection
- Mortgages & Loans
- Credit Card
- Retail Banking

# 🧠 NLP Pipeline

> An end-to-end pipeline for classifying financial complaints and analyzing their sentiment — built with classical NLP techniques and served via a modern web stack.

---

## 📦 Pipeline Overview

### 1. Data Loading

- Ingested raw complaint narratives from the dataset
- Removed records with missing narrative fields
- Filtered and retained target complaint categories

---

### 2. Exploratory Data Analysis

Conducted thorough EDA to understand the data before modeling:

| Analysis Type | Description |
|---|---|
| Distribution Analysis | Class balance across complaint categories |
| Complaint Length | Token/character length distributions |
| Word Frequency | Category-wise top terms |
| Word Clouds | Visual frequency maps per category |
| Sentiment Distribution | VADER polarity spread across the corpus |

---

### 3. Text Cleaning

A multi-step cleaning pipeline was applied to normalize raw complaint text:

```
Raw Text
  → Lowercase conversion
  → URL removal
  → Punctuation stripping
  → Number removal
  → Stopword filtering (NLTK)
  → Whitespace normalization
  → Clean Text ✓
```

---

### 4. Feature Engineering

**Vectorization Method:** TF-IDF

| Parameter | Value |
|---|---|
| `max_features` | 20,000 |
| `ngram_range` | (1, 2) — Unigrams + Bigrams |

---

### 5. Model Training

Three classifiers were trained and benchmarked against each other:

| Model | Type |
|---|---|
| Multinomial Naive Bayes | Probabilistic baseline |
| Logistic Regression ✅ | Selected for deployment |
| Linear SVM | Strong linear discriminator |

---

### 6. Model Evaluation

Models were evaluated using a comprehensive set of metrics:

- **Accuracy** — Overall correctness
- **Precision** — Positive predictive value per class
- **Recall** — Sensitivity per class
- **F1 Score** — Harmonic mean of precision & recall
- **Confusion Matrix** — Visual error breakdown across categories

---

### 7. Feature Interpretation

Post-training interpretability was extracted to understand model decisions:

- Most important words per complaint category
- Top TF-IDF weighted terms globally
- Category-specific keyword signatures

---

### 8. Sentiment Analysis

Sentiment scoring combines rule-based and domain-adapted approaches:

**Base Engine:** NLTK VADER

**Custom Financial Sentiment Rules:**

```python
# Negative Indicators
negative_terms = ["fraud", "unauthorized", "scam", "denied", "unresolved"]

# Positive Indicators
positive_terms = ["approved", "refund", "resolved", "helpful"]
```

---

## 🏗️ System Architecture

### Classification Flow

```
User Input
    │
    ▼
React Frontend
    │
    ▼
FastAPI Backend
    │
    ▼
TF-IDF Vectorizer
    │
    ▼
Logistic Regression Classifier
    │
    ▼
Category Prediction
```

### Sentiment Analysis Flow

```
User Input
    │
    ▼
VADER Sentiment Analyzer
    │
    ▼
Custom Financial Sentiment Rules
    │
    ▼
Sentiment Prediction
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React |
| Backend | FastAPI |
| NLP / ML | scikit-learn, NLTK |
| Vectorization | TF-IDF |
| Classifier | Logistic Regression |
| Sentiment | VADER + Custom Rules |


npm run dev

