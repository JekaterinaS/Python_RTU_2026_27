"use strict";
// Worker isolates free-form SQL from the UI; the controller terminates slow queries.
const BASE = "https://cdn.jsdelivr.net/npm/sql.js@1.13.0/dist/";
importScripts("lesson10-sql-core.js");
let engine, db;
self.onmessage = async ({data}) => {
  try {
    if (!engine) {
      importScripts(BASE + "sql-wasm.js");
      engine = await initSqlJs({locateFile: filename => BASE + filename});
    }
    if (data.type === "init" || data.type === "reset") {
      if (db) db.close();
      db = Lesson10SqlCore.createDatabase(engine);
      self.postMessage({ok:true, text:"Sākuma dati: 5 uzdevumi, 3 lietotāji, 50 receptes."});
    } else if (data.type === "run" && db) {
      self.postMessage({ok:true, text:Lesson10SqlCore.formatResults(Lesson10SqlCore.execute(db,data.sql))});
    } else {
      throw new Error("Vispirms ielādē dzinēju.");
    }
  } catch (error) {
    self.postMessage({ok:false, text:String(error.message || error)});
  }
};
