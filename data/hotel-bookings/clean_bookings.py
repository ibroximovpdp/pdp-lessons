import pandas as pd
df = pd.read_csv('bookings_2025_raw.csv')
# print(df.shape)
# print(df.info())
# print(df.isnull().sum())


# print(df.duplicated().sum())
# print(df.drop_duplicates(inplace=True))



# df["city"] = df["city"].str.strip().str.title().replace({
#     "Toshkent": "Tashkent", 
#     "Samarqand": "Samarkand", 
#     "Buxoro": "Bukhara", 
#     "Xiva": "Khiva"})
# df["channel"] = df["channel"].str.strip().str.capitalize()
# print(df["city"].value_counts())
# print(df["channel"].value_counts())

# print(df["city"].unique())



# df["channel"] = df["channel"].str.strip().str.capitalize()
# print(df["channel"].value_counts())


# print(df["channel"].unique())


df["price_per_night_usd"] = df["price_per_night_usd"].str.replace("$", "", regex=False)
df["price_per_night_usd"] = pd.to_numeric(df["price_per_night_usd"], errors="coerce")
df["price_per_night_usd"] = df["price_per_night_usd"].fillna(df.groupby("hotel_name")["price_per_night_usd"].transform("median"))

df["valid_nights"] = (df["nights"] >= 1) & (df["nights"] <= 21)
print((~df["valid_nights"]).sum())

valid_df = df[(df["valid_nights"]) & (df["status"] == "Completed")]
print(len(valid_df))
print((valid_df["nights"] * valid_df["price_per_night_usd"]).sum())

df.to_csv("bookings_2025_cleaned.csv", index=False)


