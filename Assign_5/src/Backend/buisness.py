import os


def get_bands():
    bands_path = os.path.join(os.path.dirname(__file__), "bands.txt")
    with open(bands_path, "r", encoding="utf-8") as bands_file:
        names = bands_file.read()
        return names.split()
        # for i, line in enumerate(bands_file, start=1):
        #     print(f"Band {i}: {line.strip()}")
