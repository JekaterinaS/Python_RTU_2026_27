# Izdalām aprēķinu funkcijā, kuru var pārbaudīt atsevišķi.
def total(amounts):
    return sum(amounts)

if __name__ == "__main__":
    print(total([215, 150, 165]))
    assert total([]) == 0

