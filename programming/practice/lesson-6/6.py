class BankAccount:
    __balance = 1000

    def transfer(self,amount, receiver=12345):
        self.__balance -= amount
        receiver.bala