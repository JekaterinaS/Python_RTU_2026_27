from flask import Flask, request
from markupsafe import escape
app = Flask(__name__)

@app.get("/")
def index():
    return "<h1>Flask maršruti</h1>"

@app.get("/hello/<name>")
def hello(name):
    return f"<h1>Sveiks, {escape(name)}!</h1>"

@app.get("/search")
def search():
    return {"q": request.args.get("q", "")}

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
