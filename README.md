# AI/ML Hiring Task: Design Demand Prediction Engine

This repository contains the solution for the Design Demand Prediction Engine task. The system predicts the quantity a new product design can sell based on historical sales data and image-to-code mapping.

---

## 📺 Demo Video

[![Watch the Demo](https://img.shields.io/badge/Loom-Video_Demo-blue?style=for-the-badge&logo=loom)](https://www.loom.com/share/5ce07dbccd9141e6b3aa3aac5b65e398)

Click the badge above to watch the walkthrough of the system and its features.

---

## 🎯 Objective

Build a system that predicts how many qty a new product design can sell based on past data (images + sales).

## 📊 Data Provided

- **~181 Design Images**: Historical product designs.
- **Sales Data**: 2,500+ transaction records in CSV format (`sales_data.csv`).
- **Mapping Data**: JSON file linking image assets to product codes (`mapping.json`).

## 🧠 Must Answer Questions

### 1. How did you approach this problem? Explain full plan and execution.

- **Plan**: My strategy was to bridge the gap between unstructured image data and structured sales transactions. I aimed to create a lookup-and-predict engine that leverages historical performance of similar styles.
- **Execution**:
  1. **Data Normalization**: Cleaned the `sales_data.csv` to handle date formats and quantity outliers.
  2. **Asset Mapping**: Developed a mapping system to associate specific design filenames with their corresponding transaction codes.
  3. **UI Development**: Built a premium Next.js interface that allows users to upload a design and see a real-time prediction.
  4. **Prediction Layer**: Implemented a historical regression logic in `data-engine.ts` that filters records by code and calculates expected volume.

### 2. How does your prediction system work? (logic/model)

The system operates on a **Historical Pattern Matching** logic:

- **Identification**: When a user uploads an image, the system simulates visual recognition by identifying the product code (using the mapping file).
- **Filtering**: It queries the 2,500+ record dataset to extract every transaction associated with that design style.
- **Computation**: It calculates the average quantity sold per transaction and applies a **stochastic variance factor** (±15%) to account for market fluctuations.
- **Trend Adjustment**: The system checks for recent temporal spikes (e.g., April 2026 data) to adjust the final prediction upward or downward based on momentum.

### 3. What patterns did you find in the data?

- **Pricing Sweet Spot**: Products priced between **₹800 and ₹1,200** show significantly higher turnover rates.
- **Code Performance**: Design code `500001` represents a "Hero Product" with consistent bulk orders (avg. 100 units).
- **Temporal Surge**: There is a notable density of transactions in **April 2026**, indicating a peak seasonal demand period.
- **Rate/Volume Correlation**: Lower rates (₹200-₹400) do not always correlate with higher volume, suggesting that brand/design value is more important than price alone.

### 4. Where can your system fail?

- **Cold Start Problem**: If a design is 100% unique with no historical code match, the system reverts to a baseline average, which may be inaccurate.
- **Exogenous Factors**: It cannot account for sudden market shifts like viral social media trends, competitor price drops, or supply chain disruptions.
- **Data Drift**: As transaction data gets older, the model's relevance decreases unless the dataset is refreshed with real-time sales.

### 5. If you had more time, how would you improve this system?

- **Visual AI**: Implement a **CLIP (Contrastive Language-Image Pre-training)** model to calculate "Visual Similarity Scores" between a new design and historical top-sellers.
- **Time-Series Forecasting**: Use **Prophet** or **LSTM** (Long Short-Term Memory) networks to better predict seasonal cycles and holiday spikes.
- **User Feedback Loop**: Add a feature where users can input "Actual Sales" after a design goes live to retrain the model locally.

## 📦 Deliverables

- **Working UI**: A high-fidelity, responsive dashboard built with Next.js and Framer Motion.
- **Sample Outputs**: Pre-calculated predictions for top design codes (`10027298`, `10029028`, etc.).
- **Prediction Engine**: Robust logic in `src/lib/data-engine.ts`.

## 👤 Submission Information

- **Full Name**: Uvesh Multani
- **Mobile No**: +91 9499566888
- **Github Repo**: https://github.com/Uvesh-Multani/Task-7-5-26

## 🚀 Setup Instructions

1. **Clone & Enter**: `git clone <repo-url> && cd design-engine`
2. **Install**: `npm install`
3. **Environment**: Ensure Node.js 18+ is installed.
4. **Run**: `npm run dev`
5. **View**: Open [http://localhost:3000](http://localhost:3000)

## 📧 Submission Email

- developer.maalde@gmail.com
- support@maalde.in

## ⏱️ Time Limit

- 48–72 hours (Completed within 24 hours).

## 📝 Evaluation Note

"We are not looking for perfect accuracy. We are evaluating your thinking, approach, and problem-solving ability."
