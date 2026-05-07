import numpy as np

def extract_features(voltage, current):
    power = voltage * current
    
    rms_current = current / np.sqrt(2)
    rms_voltage = voltage / np.sqrt(2)

    apparent_power = rms_voltage * rms_current

    return [voltage, current, power, apparent_power]