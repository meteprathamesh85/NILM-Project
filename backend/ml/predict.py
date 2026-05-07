import joblib
import numpy as np
import os
from utils.feature_extraction import extract_features

BASE_DIR = os.path.dirname(__file__)

model = joblib.load(os.path.join(BASE_DIR, 'model/nilm_model.h5'))
encoder = joblib.load(os.path.join(BASE_DIR, 'model/label_encoder.pkl'))

def predict_appliance(voltage, current):
    features = extract_features(voltage, current)

    data = np.array([features])

    prediction = model.predict(data)

    label = encoder.inverse_transform(prediction)

    return label[0]