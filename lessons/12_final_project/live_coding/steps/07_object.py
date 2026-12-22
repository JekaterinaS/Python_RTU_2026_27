class Expense:
    def __init__(self, category, cents):
        self.category = category
        self.cents = cents

    def euros(self):
        return self.cents / 100


bread = Expense("food", 215)
print(bread.category, bread.euros())
