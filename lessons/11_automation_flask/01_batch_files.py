from report_tools import DATA, discover
for path in discover(DATA):
    print(path.name)
