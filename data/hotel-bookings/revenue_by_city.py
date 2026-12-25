import pandas as pd
import matplotlib.pyplot as plt

bookings = pd.read_csv('bookings.csv')
hotels = pd.read_csv('hotels.csv')

print("Bookings ustunlari:", bookings.columns.tolist())
print("Hotels ustunlari:", hotels.columns.tolist())

df = bookings.merge(hotels, on='hotel_id')

df['revenue'] = df['nights'] * df['price_per_night_usd']

city_revenue = df.groupby('city')['revenue'].sum().sort_values(ascending=False)

fig, ax = plt.subplots(figsize=(8, 5))
city_revenue.plot(kind='bar', ax=ax, color='skyblue')

ax.set_title('Revenue by City')
ax.set_xlabel('City')
ax.set_ylabel('Revenue (USD)')
plt.xticks(rotation=45)

fig.savefig('revenue_by_city.png', dpi=200, bbox_inches='tight')
plt.show()




df = 