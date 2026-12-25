# class Employee:
#     def __init__(self,name,salary):
#         self.name = name
#         self.salary = salary   

#     def annual_salary(self):
#         return self.salary * 12


# class Manager(Employee):
#     def __init__(self,name,salary,bonus):
#         super().__init__(name,salary)
#         self.bonus = bonus

#     def annual_salary(self),
#         return super().annual_salary()+super().bonus


# e = Employee("John", 5000)
# m = Manager("Alice", 7000, 2000)
# print(f"{e.name}'s annual salary: {e.annual_salary()}")
# print(f"{m.name}'s annual salary: {m.annual_salary()}")






class Temprature:
    def __init__(self,celsuis=0):
        self.set.celsuis(celsuis)

    def get_celsuis(self):
        return self