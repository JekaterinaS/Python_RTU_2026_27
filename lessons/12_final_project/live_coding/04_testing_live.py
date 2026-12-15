import unittest

def average(numbers):
    return sum(numbers) / len(numbers) if numbers else None

class TestAverage(unittest.TestCase):
    def test_normal(self):
        self.assertEqual(average([10, 20, 30]), 20)

    def test_empty(self):
        self.assertIsNone(average([]))

if __name__ == "__main__":
    unittest.main()

