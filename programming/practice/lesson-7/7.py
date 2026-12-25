import json
import os


class Table:
    def __init__(self, number, seats):
        self.number = number
        self.seats = seats


class Dish:
    def __init__(self, name, price, category):
        self.name = name
        self.price = price
        self.category = category


class Order:
    def __init__(self, table_number, has_card):
        self.table_number = table_number
        self.has_card = has_card
        self.items = []

    def add_item(self, dish):
        self.items.append(dish)

    def remove_item(self, dish_name):
        for dish in self.items:
            if dish.name.lower() == dish_name.lower():
                self.items.remove(dish)
                return
        raise ValueError("This dish is not in the order")

    def get_subtotal(self):
        total = 0
        for dish in self.items:
            total = total + dish.price
        return total


class Bill:
    def __init__(self, order):
        self.order = order
        self.subtotal = order.get_subtotal()

        if order.has_card:
            self.discount = self.subtotal * 15 // 100
        else:
            self.discount = 0

        after_discount = self.subtotal - self.discount
        self.service = after_discount * 10 // 100

        self.total = after_discount + self.service

    def split(self, guests):
        if guests < 1:
            raise ValueError("Guests must be at least 1")
        each = self.total // guests
        left = self.total % guests
        shares = [each] * guests
        shares[0] = shares[0] + left
        return shares

    def show(self):
        print("----- Bill, table", self.order.table_number, "-----")
        for dish in self.order.items:
            print(dish.name, dish.price)
        print("Subtotal:", self.subtotal)
        if self.discount > 0:
            print("Loyalty discount 15%: -" + str(self.discount))
        print("Service 10%:", self.service)
        print("TOTAL:", self.total)


class Restaurant:
    def __init__(self):
        self.tables = {}
        self.menu = {}
        self.orders = {}

    def get_order(self, number):
        if number not in self.tables:
            raise ValueError("Table does not exist")
        if number not in self.orders:
            raise ValueError("This table has no open order")
        return self.orders[number]

    def add_table(self, number, seats):
        if number in self.tables:
            raise ValueError("Table already exists")
        if seats < 1:
            raise ValueError("Seats must be more than 0")
        self.tables[number] = Table(number, seats)

    def add_dish(self, name, price, category):
        if category != "food" and category != "drink":
            raise ValueError("Category must be food or drink")
        if price < 1:
            raise ValueError("Price must be more than 0")
        self.menu[name.lower()] = Dish(name, price, category)

    def open_order(self, number, has_card):
        if number not in self.tables:
            raise ValueError("Table does not exist")
        if number in self.orders:
            raise ValueError("This table already has an open order")
        self.orders[number] = Order(number, has_card)

    def add_item(self, number, dish_name, qty):
        order = self.get_order(number)
        if dish_name.lower() not in self.menu:
            raise ValueError("This dish is not in the menu")
        if qty < 1:
            raise ValueError("Quantity must be at least 1")
        dish = self.menu[dish_name.lower()]
        for i in range(qty):
            order.add_item(dish)

    def remove_item(self, number, dish_name):
        order = self.get_order(number)
        order.remove_item(dish_name)

    def get_bill(self, number):
        order = self.get_order(number)
        return Bill(order)

    def close_order(self, number):
        bill = self.get_bill(number)
        del self.orders[number]
        return bill

    def move_order(self, from_number, to_number):
        order = self.get_order(from_number)
        if to_number not in self.tables:
            raise ValueError("Target table does not exist")
        if to_number in self.orders:
            raise ValueError("Target table already has an open order")
        del self.orders[from_number]
        order.table_number = to_number
        self.orders[to_number] = order

    def merge_tables(self, number_a, number_b):
        if number_a == number_b:
            raise ValueError("Choose two different tables")
        order_a = self.get_order(number_a)
        order_b = self.get_order(number_b)
        order_a.items = order_a.items + order_b.items
        if order_b.has_card:
            order_a.has_card = True
        del self.orders[number_b]

    def save(self, filename):
        data = {"tables": [], "menu": [], "orders": []}

        for table in self.tables.values():
            data["tables"].append({"number": table.number, "seats": table.seats})

        for dish in self.menu.values():
            data["menu"].append({"name": dish.name, "price": dish.price,
                                 "category": dish.category})

        for order in self.orders.values():
            names = []
            for dish in order.items:
                names.append(dish.name)
            data["orders"].append({"table_number": order.table_number,
                                   "has_card": order.has_card,
                                   "items": names})

        with open(filename, "w", encoding="utf-8") as file:
            json.dump(data, file, indent=2)

    def load(self, filename):
        if not os.path.exists(filename):
            return

        with open(filename, encoding="utf-8") as file:
            data = json.load(file)

        for t in data["tables"]:
            self.tables[t["number"]] = Table(t["number"], t["seats"])

        for d in data["menu"]:
            self.menu[d["name"].lower()] = Dish(d["name"], d["price"], d["category"])

        for o in data["orders"]:
            order = Order(o["table_number"], o["has_card"])
            for name in o["items"]:
                order.add_item(self.menu[name.lower()])
            self.orders[order.table_number] = order


FILE = "data.json"

HELP = """Commands:
  add-table <number> <seats>
  add-dish <name> <price> <food|drink>
  open <table> [card]          (card = guest has loyalty card)
  add <table> <dish> [qty]
  remove <table> <dish>
  bill <table> [guests]        (guests = split the bill)
  close <table> [guests]       (pay and close the order)
  move <from_table> <to_table>
  merge <table_a> <table_b>
  menu
  tables
  help
  exit
Dish names must be one word, for example Plov or Cola."""


def show_split(bill, guests):
    shares = bill.split(guests)
    print("Split between", guests, "guests:")
    number = 1
    for share in shares:
        print("  guest", number, "pays", share)
        number = number + 1


def main():
    rest = Restaurant()
    rest.load(FILE)
    print("Restaurant Order Management System. Type help.")

    while True:
        line = input("> ")
        parts = line.split()
        if len(parts) == 0:
            continue
        command = parts[0]

        try:
            if command == "exit":
                break

            elif command == "help":
                print(HELP)

            elif command == "add-table":
                rest.add_table(int(parts[1]), int(parts[2]))
                print("Table added")

            elif command == "add-dish":
                rest.add_dish(parts[1], int(parts[2]), parts[3])
                print("Dish added")

            elif command == "open":
                has_card = len(parts) > 2 and parts[2] == "card"
                rest.open_order(int(parts[1]), has_card)
                print("Order opened")

            elif command == "add":
                qty = 1
                if len(parts) > 3:
                    qty = int(parts[3])
                rest.add_item(int(parts[1]), parts[2], qty)
                print("Added")

            elif command == "remove":
                rest.remove_item(int(parts[1]), parts[2])
                print("Removed")

            elif command == "bill":
                bill = rest.get_bill(int(parts[1]))
                bill.show()
                if len(parts) > 2:
                    show_split(bill, int(parts[2]))

            elif command == "close":
                bill = rest.close_order(int(parts[1]))
                bill.show()
                if len(parts) > 2:
                    show_split(bill, int(parts[2]))
                print("Paid. Order closed.")

            elif command == "move":
                rest.move_order(int(parts[1]), int(parts[2]))
                print("Order moved")

            elif command == "merge":
                rest.merge_tables(int(parts[1]), int(parts[2]))
                print("Tables merged")

            elif command == "menu":
                for dish in rest.menu.values():
                    print(dish.name, dish.price, dish.category)

            elif command == "tables":
                for table in rest.tables.values():
                    if table.number in rest.orders:
                        state = "busy"
                    else:
                        state = "free"
                    print("table", table.number, "-", table.seats, "seats,", state)

            else:
                print("Unknown command. Type help.")

            rest.save(FILE)

        except ValueError as error:
            print("Error:", error)
        except IndexError:
            print("Not enough arguments. Type help.")


main()