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


# palīg funkcijas
# uztaisīsim jaunu kolonnu izmantojot apply un funkciju kas pārvēs jan.csv , feb.csv un mar.csv uz skaitļiem 1, 2 un 3
def month_number(source):
    # piezimē varētu arī ar switch case vai dictionary, bet šeit izmantojam if-elif-else # TODO patstāvīgi uztaisīt dictionary variantu
    if source == "jan.csv":
        return 1
    elif source == "feb.csv":
        return 2
    elif source == "mar.csv":
        return 3
    elif source == "apr.csv":
        return 4
    elif source == "may.csv":
        return 5
    elif source == "jun.csv":
        return 6
    elif source == "jul.csv":
        return 7
    elif source == "aug.csv":
        return 8
    elif source == "sep.csv":
        return 9
    elif source == "oct.csv":
        return 10
    elif source == "nov.csv":
        return 11
    elif source == "dec.csv":
        return 12
    else:
        return None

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
    # pieliksim category columnu kā argumentu, lai varētu filtrēt pēc kategorijas
    # pēc noklusējum to sauc category, bet varam to mainīt uz citu nosaukumu
    parser.add_argument(
        "-c",
        "--category",
        type=str,
        default="category",
        help="category column name to group by (default: 'category')",
    )
    # pieliksim vēl klāt arī amount columnu kā argumentu, lai varētu filtrēt pēc amount
    parser.add_argument(
        "-a",
        "--amount",
        type=str,
        default="amount",
        help="column name to sum amounts (default: 'amount')",
    )
    args = parser.parse_args()

    # izveidojam mainīgos no argumentiem principā tie ir aliases, bet varam tos izmantot kā mainīgos
    input_dir = args.input
    output_dir = args.output
    category_col = args.category
    amount_col = args.amount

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

    df_list = []
    # apstrādājam katru csv failu
    for csv_file in csv_files:
        # nolasam csv failu
        df = pd.read_csv(csv_file)
        print(f"Processing {csv_file}...")
        # veicam kādu apstrādi, piemēram, izvadam informāciju par datiem
        # print(df.head())
        # jaunu k
        df["source"] = csv_file.name # pievienojam jaunu kolonnu ar faila nosaukumu
        df_list.append(df) #svarīgi pievienojam df sarakstam

    # izveidojam kopīgu datafram
    df = pd.concat(df_list, ignore_index=True)
    # izveidosim jauno kolonnu month_number izmantojot apply un month_number funkciju
    df["month_number"] = df["source"].apply(month_number)
    # tagad varam sakārtot pēc month_number
    df = df.sort_values(by="month_number")
    # izdrukājam pirmās 5 rindas
    # print(df.head())
    # tagad neliels reports par izdevumiem pa kategorijām un mēnešiem
    summary = df.groupby([category_col], as_index=False)[amount_col].sum()
    # saglabājam summary uz output_dir ar datumu kad to izveidojam
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S") # izveidojam timestamp formātā YYYYMMDD_HHMMSS
    # varat pamainīt formātu uz YYYY-MM-DD_HH-MM-SS ja vēlaties vai kādu citu
    # iespējams jums vajag tikai YYYYMMDD vai YYYY-MM-DD formātu, tad varat to mainīt šeit
    summary_file = output_dir / f"summary_{timestamp}.csv"
    summary.to_csv(summary_file, index=False)
    print(f"Summary saved to {summary_file}")

    # vēl uztaisīsim vizualizāciju pa mēnešiem un kategorijām. Mēs izmantosim seaborn bibliotēku, jo tā ir vieglāk lietojama un izskatās labāk nekā matplotlib.
    # un saglabāsim to uz output_dir ar datumu kad to izveidojam
    plt.figure(figsize=(10, 6))
    sns.lineplot(data=df, x="month_number", y=amount_col, hue=category_col)
    # saglabājam vizualizāciju uz output_dir ar datumu kad to izveidojam
    plot_file = output_dir / f"plot_{timestamp}.png"
    plt.savefig(plot_file)
    print(f"Plot saved to {plot_file}")
