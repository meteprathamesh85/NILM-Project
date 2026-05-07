import pandas as pd
from sklearn.preprocessing import LabelEncoder
import joblib
import os

def load_data(path):

    data = pd.read_csv(path)

    X = data[['voltage', 'current', 'power']]
    
    encoder = LabelEncoder()

    y = encoder.fit_transform(data['Appliance'])

    BASE_DIR = os.path.dirname(os.path.dirname(__file__))

    model_path = os.path.join(BASE_DIR, "model", "label_encoder.pkl")

    joblib.dump(encoder, model_path)

    return X, y