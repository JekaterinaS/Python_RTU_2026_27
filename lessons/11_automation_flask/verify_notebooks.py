from pathlib import Path
import nbformat
from nbclient import NotebookClient

for path in sorted(Path(__file__).resolve().parent.glob("*.ipynb")):
    notebook = nbformat.read(path, as_version=4)
    nbformat.validate(notebook)
    NotebookClient(notebook, timeout=120, kernel_name="python3").execute()
    print("OK", path.name)
