import json

with open("data/analytics.json", "r") as f:
    ANALYTICS = json.load(f)


def get_analytics():
    return ANALYTICS