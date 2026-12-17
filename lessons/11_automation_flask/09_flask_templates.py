from flask import Flask, render_template
app = Flask(__name__)

@app.get("/")
def index():
    # tā vietā lai rakstītu html šeit, mēs varam izmantot templates, kas ir atsevišķi html faili
    # Flask piedāvā render_template funkciju, kas ļauj mums izmantot templates
    # hello.html šablons atradas templates mapē, kas ir tajā pašā direktorijā kā šis fails
    return render_template("hello.html", names=["Anna", "Jānis", "Līga"])

# es varu atbalstīt arī dinamiskus maršrutus, piemēram /hello/<name> kur <name> ir mainīgais, kas tiek nodots funkcijai
@app.get("/hello/<name>")
def hello(name):
    return render_template("hello.html", names=[name])

# es varu atbalstīt arī divus cilvēku vārdus
@app.get("/hello/<name1>/<name2>")
def hello_two(name1, name2):
    return render_template("hello.html", names=[name1, name2])

# TODO pieliket arī 3 un 4 vārdus, un arī atbalstīt neierobežotu skaitu vārdu, izmantojot *args
# pamēģināsim izmanot neierobežotu skaitu vārdu, izmantojot *args
@app.get("/hello/<path:names>")
def hello_many(names):
    # sadalām names pēc /
    names_list = names.split("/")
    return render_template("hello.html", names=names_list)

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000)
