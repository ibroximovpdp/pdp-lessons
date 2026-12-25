import pandas as pd

df = pd.read_csv('supplier_deliveries_raw.csv')

for ustun in df.select_dtypes(include='object').columns:
    df[ustun] = df[ustun].astype(str).str.split().str.join(' ').str.title()

df = df.replace({'Llc': 'LLC', 'Hp': 'HP', 'Toshkent': 'Tashkent'}, regex=True)

df.to_csv('supplier_deliveries_clean.csv', index=False)
print("TAYYOR! Fayl tozalandi.")
