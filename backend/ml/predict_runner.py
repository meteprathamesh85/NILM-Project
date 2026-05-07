import sys
from predict import predict_appliance

voltage = float(sys.argv[1])
current = float(sys.argv[2])

result = predict_appliance(voltage, current)

print(result)