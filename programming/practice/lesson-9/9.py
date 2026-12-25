class Temperature:
    def __init__(self, celsius=0):
        self.set_celsius(celsius)

    def get_celsius(self):
        return self.__celsius

    def set_celsius(self, value):
        if value < -273.15:
            raise ValueError("Below absolute zero")
        self.__celsius = value

    def get_fahrenheit(self):
        return self.__celsius * 9 / 5 + 32

# Ishlatilishi:
t = Temperature(25)
print(t.get_celsius())     # 25
print(t.get_fahrenheit())  # 77.0

t.set_celsius(30)
print(t.get_celsius())     # 30
