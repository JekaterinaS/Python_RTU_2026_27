"""Pārbauda notebook ar īstu Jupyter kodolu izolētā mapē."""
import os
import shutil
from pathlib import Path
from tempfile import TemporaryDirectory

import nbformat
from nbclient import NotebookClient

LESSON = Path(__file__).resolve().parent

def main():
    os.environ.setdefault("MPLBACKEND", "Agg")
    for path in sorted(LESSON.glob("*.ipynb")):
        with TemporaryDirectory() as work:
            notebook = nbformat.read(path, as_version=4)
            nbformat.validate(notebook)
            if path.name.startswith("00_"):
                shutil.copyfile(LESSON.parent / "09_rest_apis/recipes.csv", Path(work) / "recipes.csv")
            if path.name == "04_api_json_pandas_sqlite.ipynb":
                for cell in notebook.cells:
                    if cell.cell_type == "code":
                        cell.source = cell.source.replace("EXCEL = False", "EXCEL = True")
            NotebookClient(notebook, timeout=120, kernel_name="python3",
                           resources={"metadata": {"path": work}}).execute()
            print("OK:", path.name, flush=True)

if __name__ == "__main__":
    main()
