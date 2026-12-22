"""Atkārtots aprēķins. Izsauc vienu funkciju ar divām dažādām ievadēm."""
def calculate_total(amounts):
    return sum(amounts)


amounts = [215, 150, 165]
print(calculate_total(amounts))
assert calculate_total([]) == 0
