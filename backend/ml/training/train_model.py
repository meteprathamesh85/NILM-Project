import os
import joblib

from utils.preprocess import load_data
from sklearn.ensemble import RandomForestClassifier
from ml.utils.preprocess import load_data


def train_model():

    BASE_DIR = os.path.dirname(os.path.dirname(__file__))

    data_path = os.path.join(BASE_DIR, "dataset.csv")

    model_out = os.path.join(BASE_DIR, "model", "nilm_model.pkl")

    X, y = load_data(data_path)

    model = RandomForestClassifier(
        n_estimators=120,
        max_depth=None,
        random_state=42,
        n_jobs=-1
    )

    model.fit(X, y)

    joblib.dump(model, model_out)

    return True


if __name__ == "__main__":
    train_model()
    print("✅ Model retrained & saved")