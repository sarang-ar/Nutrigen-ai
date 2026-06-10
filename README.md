# 🥗 NutriGen AI - Personalized Nutrition Plan Generator

An AI-powered nutrition planning platform that generates personalized meal plans based on an individual's health profile, dietary preferences, fitness goals, allergies, health conditions, cuisine preferences, and budget constraints.

The system combines **Genetic Algorithms**, **Artificial Intelligence**, and **Nutrition Science** to create optimized meal plans that help users achieve their health goals while maintaining nutritional balance and affordability.

---

## 🌟 Features

### 👤 Personalized Health Assessment

* Calculates **BMI (Body Mass Index)**
* Calculates **BMR (Basal Metabolic Rate)**
* Estimates **TDEE (Total Daily Energy Expenditure)**
* Evaluates user health metrics and nutritional requirements

### 🎯 Goal-Based Nutrition Planning

Generate customized meal plans for:

* Weight Loss
* Weight Gain
* Muscle Building
* Weight Maintenance

### 🍽️ Smart Meal Plan Generation

Meal plans are personalized based on:

* Age
* Gender
* Height
* Weight
* Activity Level
* Dietary Preferences
* Food Allergies
* Medical Conditions
* Preferred Cuisines
* Daily Budget

### 🧬 Genetic Algorithm Optimization

The system treats meal planning as a multi-objective optimization problem.

The algorithm:

1. Generates candidate meal plans.
2. Evaluates nutritional accuracy.
3. Optimizes cost efficiency.
4. Matches user preferences.
5. Ensures dietary restrictions are respected.
6. Evolves better meal plans through selection, crossover, and mutation.

### 🤖 AI Nutrition Assistant

* AI-powered nutrition guidance
* Personalized health insights
* Meal recommendations
* Interactive nutrition support

### 📊 Interactive Dashboard

* Daily calorie tracking
* Macronutrient distribution charts
* BMI & BMR monitoring
* Weekly meal schedules
* Health progress visualization

### 📝 AI Recipe Generation

Generate:

* Ingredient lists
* Cooking instructions
* Preparation time
* Nutritional information
* Cooking tips

### 🔐 Authentication & Security

* JWT Authentication
* Password Hashing with bcrypt
* Secure User Sessions
* Protected Dashboard Routes

### 👨‍💼 Admin Dashboard

* User statistics
* System monitoring
* Platform analytics
* User management

---

## 🏗️ System Architecture

User Input
↓
Health Assessment (BMI, BMR, TDEE)
↓
Food Database
↓
Genetic Algorithm Optimization
↓
Personalized Meal Plan
↓
AI Recipe Generation
↓
Dashboard & Insights

---

## 🛠️ Tech Stack

### Frontend

* Next.js 16
* React 19
* TypeScript
* Tailwind CSS
* shadcn/ui
* Radix UI
* Framer Motion
* Lucide React

### Backend

* Next.js App Router
* Node.js
* MongoDB
* Mongoose

### Authentication

* JWT
* bcryptjs

### Artificial Intelligence

* Google Gemini API
* Personalized Nutrition Insights
* Recipe Generation

### Data Visualization

* Recharts
* HTML2Canvas
* jsPDF
* React-To-Print

---

## 🧬 Genetic Algorithm Workflow

### Gene

A single food item.

Example:
Chicken Breast

### Chromosome

A complete meal plan.

Example:
Breakfast + Lunch + Snack + Dinner

### Population

A collection of candidate meal plans.

### Fitness Function

The fitness score considers:

* Calorie accuracy
* Protein requirements
* Carbohydrate requirements
* Fat requirements
* User preferences
* Budget constraints
* Dietary restrictions

Higher fitness scores indicate better meal plans.

### Evolution Process

1. Population Initialization
2. Fitness Evaluation
3. Selection
4. Crossover
5. Mutation
6. Next Generation
7. Best Meal Plan Selection

---

## 📂 Project Structure

```bash
src/
│
├── app/
│   ├── dashboard/
│   ├── admin/
│   ├── auth/
│   └── api/
│
├── components/
│   ├── dashboard/
│   ├── ui/
│   └── shared/
│
├── lib/
│   ├── db.ts
│   ├── auth.ts
│   └── utils.ts
│
├── models/
├── services/
├── hooks/
└── data/
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/your-username/nutrigen-ai.git

cd nutrigen-ai
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env.local` file:

```env
MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GEMINI_API_KEY=your_gemini_api_key
```

### Start Development Server

```bash
npm run dev
```

Application runs at:

```bash
http://localhost:3000
```

---

## 📊 Example User Flow

1. User creates an account.
2. User completes health assessment.
3. System calculates BMI, BMR, and TDEE.
4. User selects:

   * Goal
   * Cuisine Preference
   * Budget
   * Allergies
   * Health Conditions
5. Genetic Algorithm generates optimized meal plans.
6. AI generates recipes.
7. Dashboard displays nutrition analytics.

---

## 🎯 Objectives

* Promote healthier eating habits.
* Reduce obesity and malnutrition.
* Provide affordable meal recommendations.
* Improve adherence to nutrition plans.
* Deliver personalized nutrition at scale.

---

## 🌍 UN Sustainable Development Goal

### SDG 3: Good Health and Well-being

This project contributes to improving health outcomes through personalized, data-driven nutrition planning and intelligent dietary recommendations.

---

## 🔮 Future Enhancements

* Wearable Device Integration
* Real-Time Calorie Tracking
* Grocery List Generation
* Barcode Food Scanner
* Meal Image Recognition
* Voice-Based Nutrition Assistant
* Multi-Language Support
* Fitness Tracker Integration

---

## 👨‍💻 Authors

**Sarang A R**
Department of Computer Science and Engineering
SRM Institute of Science and Technology, Tiruchirappalli

**Adithya Hari A**
Department of Computer Science and Engineering
SRM Institute of Science and Technology, Tiruchirappalli

---

## 📜 License

This project is licensed under the MIT License.

---

⭐ If you found this project useful, consider giving it a star on GitHub!
