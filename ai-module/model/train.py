import os
import pickle
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score

def train_model():
    print("Preparing expanded training dataset...")
    # Expanded dataset for better model training
    data = {
        'text': [
            # FAKE NEWS (label=1)
            "Aliens landed in New York today.",
            "Drinking bleach cures all viruses instantly.",
            "The earth is flat and NASA is lying to us.",
            "The moon landing was all CGI and a hoax.",
            "COVID-19 vaccines contain microchips.",
            "The government is controlling our minds with 5G towers.",
            "Reptilians secretly run all world governments.",
            "Elvis is still alive and living in Argentina.",
            "Area 51 houses alien spacecraft and technology.",
            "The sun revolves around the earth.",
            "Vaccines are designed to reduce global population.",
            "The Illuminati controls all media and banks.",
            "Fluoride in water is a mind control chemical.",
            "Princess Diana's death was orchestrated by royal family.",
            "JFK assassination was a conspiracy by the CIA.",
            # REAL NEWS (label=0)
            "The stock market experienced a slight dip on Tuesday.",
            "Scientists discover a new species of frog in the Amazon.",
            "A new tech startup raises $50M in series A funding.",
            "The sun rises in the east and sets in the west.",
            "Earth orbits around the sun approximately every 365 days.",
            "Water boils at 100 degrees Celsius at sea level.",
            "Paris is the capital of France.",
            "World Health Organization reports new guidelines for health.",
            "Scientists publish new research on climate change impacts.",
            "Major airline announces new routes to European destinations.",
            "University researchers develop new medical treatment.",
            "Government announces new infrastructure development plan.",
            "Tech company releases new smartphone with improved features.",
            "Local business expands with new branch opening.",
            "Sports team advances to championship finals."
        ],
        'label': [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 
                  0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] # 1 = Fake, 0 = Real
    }
    
    df = pd.DataFrame(data)
    X = df['text']
    y = df['label']
    
    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)
    
    print("Training TF-IDF + Logistic Regression pipeline...")
    # Create a pipeline combining Vectorizer & Classifier (Factory/Strategy pattern applied implicitly)
    pipeline = Pipeline([
        ('tfidf', TfidfVectorizer(stop_words='english', max_features=5000)),
        ('clf', LogisticRegression(random_state=42))
    ])
    
    pipeline.fit(X_train, y_train)
    
    # Evaluate
    predictions = pipeline.predict(X_test)
    acc = accuracy_score(y_test, predictions)
    print(f"Model Accuracy (Mock): {acc * 100:.2f}%")
    
    # Save model
    model_dir = os.path.dirname(__file__)
    os.makedirs(model_dir, exist_ok=True)
    model_path = os.path.join(model_dir, 'fake_news_model.pkl')
    
    with open(model_path, 'wb') as f:
        pickle.dump(pipeline, f)
        
    print(f"Model successfully saved to {model_path}")

if __name__ == "__main__":
    train_model()
