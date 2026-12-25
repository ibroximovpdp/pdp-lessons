class Pizza:
    def __init__(self, size, is_vegetarian, is_halal=True):
        self.size = size
        self.is_vegetarian = is_vegetarian
        self.is_halal = is_halal
        self.toppings = []

        if self.size == 'kichik':
            self.price = 40000

        elif self.size == 'o\'rta':
            self.price = 60000

        elif self.size == 'katta':
            self.price = 80000

        else:
            self.price = 0

        def add_topping(self, topping, topping_price):
            self.toppings.append(topping)
            self.price += topping_price
            print(f"{topping} qo'shildi. +{topping_price} so'm")


        def remove_topping(self, topping, topping_price):
            if topping in self.toppings:
                self.toppings.remove(topping)
                self.price -= topping_price
                print(f"{topping} olib tashlandi. -{topping_price} so'm")
            else:
                print(f"{topping} topilmadi.")




        def get_details(self):
            veg_status = "Vegetarian" if self.is_vegetarian else "Odatiy Go'shtli"
            halal_status = "Halal" if self.is_halal else "Halol emas"
            toppings_str = ', '.join(self.toppings) if self.toppings else "Faqat pishloq (qo'shimchasiz)"


            return f"Pizza o'lchami: {self.size}, Narxi: {self.price} so'm, Turlari: {veg_status}, Halol holati: {halal_status}, Qo'shimchalar: {toppings_str}"



class Order:
    def __init__(self):
        self.pizzas = []

    def add_pizza(self, pizza):
        self.pizzas.append(pizza)
        print(f"{pizza.size} pizza qo'shildi.")

    def remove_pizza(self, pizza):
        if pizza in self.pizzas:
            self.pizzas.remove(pizza)
            print(f"{pizza.size} pizza olib tashlandi.")
        else:
            print(f"{pizza.size} pizza topilmadi.")

    def set_time(self, is_rush_order):
        self.is_rush_order = is_rush_order
        if self.is_rush:
            print("Buyurtma tezkor yetkazib berish uchun belgilandi.")

        else:
            print("Odatiy yetkazib berish vaqti belgilandi.")

    def total_price(self):
        total = sum(pizza.price for pizza in self.pizzas)
        if self.is_rush:
            total += 15000
        return total

    def show_receipt(self):
        print("Chek")
        for index, pizza in enumerate(self.pizzas, start=1):
            print(f"{index}. {pizza.get_details()}")

            print("-----------------------")
        if self.is_rush:
            print("Shoshilinch buyurtma ustamasi: 15,000 so'm")
        print(f"JAMI TO'LOV: {self.get_total_price()} so'm")
        print("=======================\n")








 