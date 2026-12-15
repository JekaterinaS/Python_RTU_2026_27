"""Klase, instance, iekapsulēšana pēc konvencijas, mantošana, polimorfisms."""
class Report:
    def __init__(self, cents):
        self._cents = tuple(cents)

    def total(self):
        return sum(self._cents)

    def render(self):
        return f"Kopā: {self.total()} centi"

class DetailedReport(Report):
    def render(self):
        return f"{len(self._cents)} rindas; {super().render()}"

if __name__ == "__main__":
    for report in [Report([250, 350]), DetailedReport([250, 350])]:
        print(report.render())

