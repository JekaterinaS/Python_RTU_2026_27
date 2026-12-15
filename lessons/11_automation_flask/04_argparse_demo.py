import argparse

parser = argparse.ArgumentParser(description="Sveiciens no komandrindas")
parser.add_argument("--name", default="Python")
parser.add_argument("--count", type=int, default=1, choices=range(1, 11))
args = parser.parse_args()
for _ in range(args.count):
    print(f"Sveiks, {args.name}!")
