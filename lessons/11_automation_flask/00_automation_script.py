# tagad to ko darijām notebook pārvērtims skriptā ko var palaist ar argumentiem.
# izmantosim argparse lai pieņemtu argumentus no komandrindas.
# mums būs -i --input arguments kas norāda uz direktoriju kurā ir csv faili, 
# un -o --output arguments kas norāda uz direktoriju kurā saglabāt rezultātu.    
# pēc noklusējuma ja nav norādits -i tad skatamies darba mapes data mapē
# pēc noklusējam ja nav norādits -o tad rezultātu saglabājam output mapē. Ja output mape neeksistē tad to izveidojam.

# sākam ar skeletu:

import argparse # standarta bibliotēka argumentu apstrādei
from pathlib import Path
# laiku
from datetime import datetime

# tagad ārejās bibliotekas
import pandas as pd # datu apstrādei
# matplotlib un seaborn vizualizācijai
import matplotlib.pyplot as plt
import seaborn as sns




# izveidojam main guard

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Process some CSV files.")
    parser.add_argument(
        "-i",
        "--input",
        type=Path,
        default=Path.cwd() / "data",
        help="Input directory containing CSV files (default: ./data)",
    )
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        default=Path.cwd() / "output",
        help="Output directory to save results (default: ./output)",
    )
    args = parser.parse_args()

    input_dir = args.input
    output_dir = args.output

    # pārbaudam vai input_dir eksistē
    if not input_dir.exists():
        print(f"Input directory {input_dir} does not exist.")
        exit(1) # exit 1 nozīme kļuda exit 0 ir bez kļūdām

    # šini vieta uzskatam ka ievada mape ir - mēs gan nepārdijām vai eksistē arī faili :)
    # to arī varētu darīt

    # ja output_dir neeksistē tad izveidojam to
    output_dir.mkdir(parents=True, exist_ok=True)

    # print izvadam patreizējo situāciju
    print(f"Input directory: {input_dir}")
    print(f"Output directory: {output_dir}")

    # tagad varam apstrādāt csv failus input_dir un saglabāt rezultātu output_dir

    # nolasam visus csv failus input_dir
    csv_files = list(input_dir.glob("*.csv"))
    print(f"Found {len(csv_files)} CSV files in {input_dir}")

    # apstrādājam katru csv failu
    for csv_file in csv_files:
        # nolasam csv failu
        df = pd.read_csv(csv_file)
        print(f"Processing {csv_file}...")
        # veicam kādu apstrādi, piemēram, izvadam informāciju par datiem
        print(df.head())