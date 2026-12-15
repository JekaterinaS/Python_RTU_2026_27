# Atkomentē kļūdaino rindu, lai izpētītu traceback.
prices = ["2.50", "3.50"]
# print(sum(prices))
print(sum(float(price) for price in prices))  # 6.0; naudas projektā lietojam centus

