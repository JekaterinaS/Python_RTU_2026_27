from flask import Flask, request
from markupsafe import escape
app = Flask(__name__)

# ši principā ir statiska lapa, kas tiek atgriezta, kad lietotājs apmeklē mājas lapu
@app.get("/")
def index():
    return "<h1>Flask maršruti</h1>"

# būtisks moments ir iespēja apstrādāt neierobežotus maršrutus, piemēram /hello/<name> kur <name> ir mainīgais, kas tiek nodots funkcijai
@app.get("/hello/<name>")
def hello(name):
    return f"<h1>Sveiks, {escape(name)}!</h1>"

@app.get("/search")
def search():
    return {"q": request.args.get("q", "")}

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
