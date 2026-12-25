# class Animal:
#     def __init__(self, name):
#         self.name = name

#     def speak(self):
#         return f"{self.name} makes a sound."

# class Cat(Animal):


#     print(super().speak())  # Output: Thomas makes a sound.
#     def speak(self):
#         return f"{self.name} says Meow!"


# object = Cat("Thomas")
# print(object.speak())  # Output: Thomas says Meow!



class Engine:
    def start(self):
        return "Engine started."

    def stop(self):
        return "Engine stopped."


class Car:
    def __init__(self, mark):
        self.mark = mark
        self.engine = Engine()

little_car = Car("Toyota")
print(little_car.mark)          # Output: Toyota
print(little_car.engine.start())  # Output: Engine started.
print(little_car.engine.stop())   # Output: Engine stopped.


