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


## NLP Pipeline

The following workflow was implemented inside Jupyter Notebook.

### 1. Data Loading

- Loaded complaint narratives
- Removed missing values
- Selected target categories

### 2. Exploratory Data Analysis

Performed:

- Dataset distribution analysis
- Complaint length analysis
- Category-wise word frequency analysis
- Word clouds generation
- Sentiment distribution visualization

### 3. Text Cleaning

Applied:

- Lowercasing
- URL removal
- Punctuation removal
- Number removal
- Stopword removal
- Extra whitespace removal

### 4. Feature Engineering

Generated:

- TF-IDF Features
- Unigrams
- Bigrams

Configuration:

- max_features = 20,000
- ngram_range = (1,2)

### 5. Model Training

Trained and compared:

- Multinomial Naive Bayes
- Logistic Regression
- Linear SVM

### 6. Model Evaluation

Evaluated using:

- Accuracy
- Precision
- Recall
- F1 Score
- Confusion Matrix

### 7. Feature Interpretation

Extracted:

- Most important words per category
- Top TF-IDF weighted terms
- Category specific keywords

### 8. Sentiment Analysis

Implemented using:

- NLTK VADER

Enhanced using custom domain-specific sentiment rules.

Examples:

Negative indicators:
- fraud
- unauthorized
- scam
- denied
- unresolved

Positive indicators:
- approved
- refund
- resolved
- helpful


## System Architecture

User Input
↓
React Frontend
↓
FastAPI Backend
↓
TF-IDF Vectorizer
↓
Logistic Regression Classifier
↓
Category Prediction

User Input
↓
VADER Sentiment Analyzer
↓
Custom Financial Sentiment Rules
↓
Sentiment Prediction


## Tech Stack

### Machine Learning

- Scikit-Learn
- NLTK
- Pandas
- NumPy

### Visualization

- Matplotlib
- Seaborn
- WordCloud

### Backend

- FastAPI
- Pydantic

### Frontend

- React
- TypeScript
- TailwindCSS
- Recharts

### Development

- Jupyter Notebook
- Git
- Fedora Linux


## Installation

### Clone Repository

git clone <repo-url>

cd complaint-classification-system

### Backend

pip install -r requirements.txt

uvicorn app.main:app --reload

### Frontend

npm install

npm run dev

