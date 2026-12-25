import pandas as pd

df = pd.read_csv("bookings_2025_raw.csv")

df["channel"] = df["channel"].astype(str).str.strip()
df["lost"] = (df["status"].astype(str).str.strip() != "Completed").astype(int)

lost_by_channel = (
    df.groupby("channel")["lost"].mean() * 100
).round(1).sort_values(ascending=False)

print(lost_by_channel)
