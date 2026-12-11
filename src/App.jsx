
import { useState } from "react";
import {
  Heart, ArrowRight, Brain, Sparkles,
  ShieldCheck, Menu, X, Leaf, ArrowLeft, CheckCircle
} from "lucide-react";
import "./App.css";

const sections = [
  {
    title: "Personal Information",
    subtitle: "Let's start with a little information about you.",
    fields: [
      { key: "Gender", label: "What is your gender?", type: "select", options: ["Male", "Female"] },
      { key: "Age", label: "What is your age?", type: "number", min: 16, max: 100 },
      { key: "Degree", label: "What degree are you currently pursuing?", type: "text", placeholder: "e.g. B.Tech, BBA, BCA" }
    ]
  },
  {
    title: "Academic Wellbeing",
    subtitle: "Tell us about your academic experience.",
    fields: [
      { key: "Academic Pressure", label: "How much academic pressure do you experience?", type: "scale" },
      { key: "Work Pressure", label: "How much work pressure do you experience?", type: "scale" },
      { key: "CGPA", label: "What is your current CGPA?", type: "number", min: 0, max: 10, step: 0.01 },
      { key: "Study Satisfaction", label: "How satisfied are you with your studies?", type: "scale" }
    ]
  },
  {
    title: "Lifestyle & Daily Habits",
    subtitle: "A few questions about your everyday routine.",
    fields: [
      {
        key: "Sleep Duration",
        label: "How many hours do you usually sleep?",
        type: "select",
        options: ["Less than 5 hours", "5-6 hours", "7-8 hours", "More than 8 hours", "Others"]
      },
      {
        key: "Dietary Habits",
        label: "How would you describe your dietary habits?",
        type: "select",
        options: ["Healthy", "Moderate", "Unhealthy", "Others"]
      },
      {
        key: "Work/Study Hours",
        label: "How many hours do you spend working or studying daily?",
        type: "number",
        min: 0,
        max: 24,
        step: 0.5
      }
    ]
  },
  {
    title: "Personal Wellbeing",
    subtitle: "These final questions help complete the assessment.",
    fields: [
      {
        key: "Financial Stress",
        label: "How much financial stress do you experience?",
        type: "scale"
      },
      {
        key: "Family History of Mental Illness",
        label: "Is there a family history of mental illness?",
        type: "select",
        options: ["Yes", "No"]
      },
      {
        key: "Have you ever had suicidal thoughts ?",
        label: "Have you ever had thoughts of suicide?",
        type: "select",
        options: ["Yes", "No"],
        sensitive: true
      }
    ]
  }
];

function App() {
  const [page, setPage] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const updateAnswer = (key, value) => {
    setAnswers(prev => ({ ...prev, [key]: value }));
    setError("");
  };

  const currentSection = sections[step];

  const isSectionValid = () => {
    for (const field of currentSection.fields) {
      const value = answers[field.key];

      if (value === undefined || value === "") {
        setError("Please answer all questions before continuing.");
        return false;
      }

      if (field.type === "number") {
        const number = Number(value);

        if (
          !Number.isFinite(number) ||
          number < field.min ||
          number > field.max
        ) {
          setError(`Please enter a valid value for "${field.label}".`);
          return false;
        }
      }
    }

    return true;
  };
  const submitAssessment = async () => {
    setIsSubmitting(true);
    setError("");

    try {
      // Convert number answers from strings to numbers
      const numericFields = [
        "Age",
        "Academic Pressure",
        "Work Pressure",
        "CGPA",
        "Study Satisfaction",
        "Work/Study Hours",
        "Financial Stress"
      ];

      const formattedAnswers = { ...answers };

      numericFields.forEach(field => {
        formattedAnswers[field] = Number(formattedAnswers[field]);
      });

      // Send answers to the FastAPI backend
      const response = await fetch("http://127.0.0.1:8000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formattedAnswers)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.detail || "Prediction failed.");
      }

      setPrediction(result);
      setPage("completed");

    } catch (err) {
      setError(
        err.message || "Could not connect to the MindBridge server."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = async () => {
    if (!isSectionValid()) return;

    if (step < sections.length - 1) {
      setStep(step + 1);
    } else {
      await submitAssessment();
    }
  };
  const startAssessment = () => {
    setStep(0);
    setError("");
    setPage("assessment");
    setMenuOpen(false);
  };

  const renderField = (field) => {
    const value = answers[field.key] ?? "";

    return (
      <div className="question" key={field.key}>
        <label>{field.label}</label>

        {field.sensitive && (
          <p className="privacy-note">
            This is a sensitive question. Your response should only be
            processed with your informed consent and appropriate privacy safeguards.
            MindBridge is not a crisis or suicide-risk assessment service.
          </p>
        )}

        {field.type === "select" && (
          <select
            value={value}
            onChange={e => updateAnswer(field.key, e.target.value)}
          >
            <option value="">Select an option</option>
            {field.options.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        )}

        {field.type === "number" && (
          <input
            type="number"
            min={field.min}
            max={field.max}
            step={field.step || 1}
            placeholder={field.placeholder || "Enter your answer"}
            value={value}
            onChange={e => updateAnswer(field.key, e.target.value)}
          />
        )}

        {field.type === "text" && (
          <input
            type="text"
            placeholder={field.placeholder}
            value={value}
            onChange={e => updateAnswer(field.key, e.target.value)}
          />
        )}

        {field.type === "scale" && (
          <div className="scale-options">
            {[0, 1, 2, 3, 4, 5].map(number => (
              <button
                type="button"
                key={number}
                className={String(value) === String(number) ? "scale-btn selected" : "scale-btn"}
                onClick={() => updateAnswer(field.key, String(number))}
              >
                {number}
              </button>
            ))}
            <div className="scale-labels">
              <span>Low</span>
              <span>High</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">
          <div className="logo-icon"><Heart size={22} /></div>
          <span>mind<span className="logo-highlight">bridge</span></span>
        </div>

        <div className={`nav-links ${menuOpen ? "show" : ""}`}>
          <a href="#home" onClick={() => { setPage("home"); setMenuOpen(false); }}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#resources" onClick={() => setMenuOpen(false)}>Resources</a>
          <button className="nav-button" onClick={startAssessment}>
            Take Assessment <ArrowRight size={16} />
          </button>
        </div>

        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {page === "home" && (
        <>
          <section className="hero" id="home">
            <div className="hero-content">
              <div className="eyebrow">
                <Sparkles size={15} /> YOUR WELLBEING MATTERS
              </div>

              <h1>
                Understand yourself.
                <br />
                <span>Find your balance.</span>
              </h1>

              <p className="hero-description">
                College life comes with its own challenges.
                MindBridge helps you reflect on your wellbeing
                through a simple, personalized assessment
                and supportive insights.
              </p>

              <button className="primary-button" onClick={startAssessment}>
                Begin Your Journey <ArrowRight size={18} />
              </button>

              <div className="trust-line">
                <ShieldCheck size={17} />
                Your responses deserve privacy and care.
              </div>
            </div>

            <div className="hero-visual">
              <div className="circle circle-one"></div>
              <div className="circle circle-two"></div>
              <div className="visual-card">
                <div className="visual-icon"><Brain size={42} /></div>
                <h3>A moment for yourself.</h3>
                <p>Small steps towards better self-understanding.</p>
                <div className="visual-decoration">
                  <Leaf size={20} />
                  <span>Pause. Reflect. Grow.</span>
                </div>
              </div>
            </div>
          </section>

          <section className="features" id="about">
            <div className="section-heading">
              <span>WHAT WE OFFER</span>
              <h2>A little support goes a long way.</h2>
              <p>Make space for your wellbeing alongside your goals.</p>
            </div>

            <div className="feature-grid">
              <div className="feature-card">
                <Brain size={29} />
                <h3>Self Assessment</h3>
                <p>Reflect on your academic, lifestyle and emotional wellbeing.</p>
              </div>
              <div className="feature-card">
                <Heart size={29} />
                <h3>Personal Insights</h3>
                <p>Understand patterns in your responses through meaningful insights.</p>
              </div>
              <div className="feature-card">
                <Leaf size={29} />
                <h3>Supportive Resources</h3>
                <p>Explore helpful resources and practical wellbeing guidance.</p>
              </div>
            </div>
          </section>

          <section className="cta" id="resources">
            <h2>Make time for yourself.</h2>
            <p>Your wellbeing deserves attention too.</p>
            <button className="primary-button" onClick={startAssessment}>
              Start Assessment <ArrowRight size={18} />
            </button>
          </section>
        </>
      )}

      {page === "assessment" && (
        <section className="assessment">
          <div className="assessment-card">
            <span className="eyebrow">MINDBRIDGE ASSESSMENT</span>
            <h1>{currentSection.title}</h1>
            <p>{currentSection.subtitle}</p>

            <div className="progress">
              <div style={{ width: `${((step + 1) / sections.length) * 100}%` }}></div>
            </div>

            <small>Section {step + 1} of {sections.length}</small>

            {currentSection.fields.map(renderField)}

            {error && <p className="form-error">{error}</p>}

            <div className="assessment-actions">
              {step > 0 && (
                <button className="back-button" onClick={() => { setStep(step - 1); setError(""); }}>
                  <ArrowLeft size={16} /> Previous
                </button>
              )}

              <button
                className="primary-button"
                onClick={nextStep}
                disabled={isSubmitting}
              >
                {isSubmitting
                  ? "Analyzing Responses..."
                  : step === sections.length - 1
                    ? "Finish Assessment"
                    : "Continue"
                }
                {!isSubmitting && <ArrowRight size={18} />}
              </button>
            </div>

            <p className="form-note">
              Your answers are intended for an educational wellbeing project.
              This assessment does not provide a medical diagnosis.
            </p>
          </div>
        </section>
      )}

      {page === "completed" && (
        <section className="assessment">
          <div className="assessment-card completion-card">
            <CheckCircle size={48} color="#b9654d" />

            <h1>Assessment Completed!</h1>

            <p>Your responses have been analyzed by the MindBridge ML model.</p>

            {prediction && (
              <div className="prediction-result">
                <h2>Model Results</h2>

                <h3>
                  {prediction.prediction === 1
                    ? "Depression label: 1"
                    : "Depression label: 0"}
                </h3>

                <p>
                  Probability of the dataset's depression label being 1:
                </p>

                <h1>{prediction.probability}%</h1>

                <p>{prediction.message}</p>
                {prediction.explanations && prediction.explanations.length > 0 && (
                  <div className="shap-explanations">
                    <h2>What Influenced This Prediction?</h2>

                    <p className="shap-description">
                      These are the factors that influenced the ML model's prediction.
                      They show the model's reasoning, not a clinical assessment.
                    </p>


                    <div className="shap-list">
                      {(() => {
                        const topFactors = [...prediction.explanations]
                          .sort((a, b) => Math.abs(b.impact) - Math.abs(a.impact))
                          .slice(0, 8);

                        const maxImpact = Math.max(
                          ...topFactors.map(item => Math.abs(item.impact)),
                          0.00001
                        );

                        return topFactors.map((item, index) => {
                          const impact = Number(item.impact) || 0;
                          const barWidth = (Math.abs(impact) / maxImpact) * 100;
                          const isPositive = impact > 0;

                          return (
                            <div className="shap-item" key={index}>
                              <div className="shap-feature">
                                <span>
                                  {item.feature.replaceAll("_", " ")}
                                </span>

                                <span className={
                                  isPositive
                                    ? "shap-direction positive"
                                    : impact < 0
                                      ? "shap-direction negative"
                                      : "shap-direction neutral"
                                }>
                                  {isPositive
                                    ? "Towards label 1"
                                    : impact < 0
                                      ? "Away from label 1"
                                      : "Neutral"}
                                </span>
                              </div>

                              <div className="shap-bar-background">
                                <div
                                  className={
                                    isPositive
                                      ? "shap-bar positive-bar"
                                      : "shap-bar negative-bar"
                                  }
                                  style={{ width: `${barWidth}%` }}
                                />
                              </div>

                              <div className="shap-impact">
                                SHAP impact: {impact.toFixed(4)}
                              </div>
                            </div>
                          );
                        });
                      })()}
                    </div>


                    <p className="shap-note">
                      Note: These explanations describe how the model uses the submitted
                      information. They do not establish whether a student has depression.
                    </p>
                  </div>
                )}
              </div>
            )}

            <p className="form-note">
              This is a prediction from a machine learning model trained on
              a student dataset. It is not a medical diagnosis or a clinical
              assessment of your mental health.
            </p>

            <button
              className="primary-button"
              onClick={() => setPage("home")}
            >
              Back to Home <ArrowRight size={18} />
            </button>
          </div>
        </section>
      )}
      <footer>
        <div className="logo">
          <Heart size={19} />
          mind<span className="logo-highlight">bridge</span>
        </div>
        <p>Supporting awareness, understanding and student wellbeing.</p>
        <small>
          MindBridge is an educational wellbeing support project,
          not a diagnostic or medical service.
        </small>
      </footer>
    </div>
  );
}

export default App;

