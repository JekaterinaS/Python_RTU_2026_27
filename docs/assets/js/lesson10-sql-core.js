"use strict";
// Shared SQLite setup for the browser worker and Node integration tests.
(function (root) {
  const recipes = [[1,"Classic Margherita Pizza","Italian",20,15,4.6],[2,"Vegetarian Stir-Fry","Asian",15,20,4.7],[3,"Chocolate Chip Cookies","American",15,10,4.9],[4,"Chicken Alfredo Pasta","Italian",15,20,4.9],[5,"Mango Salsa Chicken","Mexican",15,25,4.9],[6,"Quinoa Salad with Avocado","Mediterranean",20,15,4.4],[7,"Tomato Basil Bruschetta","Italian",15,10,4.7],[8,"Beef and Broccoli Stir-Fry","Asian",20,15,4.7],[9,"Caprese Salad","Italian",10,0,4.6],[10,"Shrimp Scampi Pasta","Italian",15,20,4.3],[11,"Chicken Biryani","Pakistani",30,45,5],[12,"Chicken Karahi","Pakistani",20,30,4.8],[13,"Aloo Keema","Pakistani",25,35,4.6],[14,"Chapli Kebabs","Pakistani",30,20,4.7],[15,"Saag (Spinach) with Makki di Roti","Pakistani",40,30,4.3],[16,"Japanese Ramen Soup","Japanese",20,25,4.9],[17,"Moroccan Chickpea Tagine","Moroccan",15,30,4.5],[18,"Korean Bibimbap","Korean",30,20,4.9],[19,"Greek Moussaka","Greek",45,45,4.3],[20,"Butter Chicken (Murgh Makhani)","Pakistani",30,25,4.5],[21,"Thai Green Curry","Thai",20,30,4.2],[22,"Mango Lassi","Indian",10,0,4.7],[23,"Italian Tiramisu","Italian",30,0,4.6],[24,"Turkish Kebabs","Turkish",25,15,4.6],[25,"Blueberry Banana Smoothie","Smoothie",10,0,4.8],[26,"Mexican Street Corn (Elote)","Mexican",15,15,4.6],[27,"Russian Borscht","Russian",30,40,4.3],[28,"South Indian Masala Dosa","Indian",40,20,4.4],[29,"Lebanese Falafel Wrap","Lebanese",15,10,4.7],[30,"Brazilian Caipirinha","Brazilian",5,0,4.4],[31,"Spanish Patatas Bravas","Spanish",20,30,4.5],[32,"Vietnamese Fresh Spring Rolls","Vietnamese",15,10,4.2],[33,"Mediterranean Quinoa Salad","Mediterranean",20,15,4.8],[34,"Japanese Matcha Green Tea Ice Cream","Japanese",30,15,4.2],[35,"Brazilian Chocolate Brigadeiros","Brazilian",20,10,4.2],[36,"Mexican Chicken Enchiladas","Mexican",25,20,4.1],[37,"Thai Coconut Shrimp Curry","Thai",20,15,4.9],[38,"Greek Spanakopita","Greek",30,40,4.6],[39,"Moroccan Couscous Salad","Moroccan",15,10,4.1],[40,"Classic Mojito","Cocktail",10,0,4.7],[41,"Caprese Bruschetta","Italian",15,5,4.2],[42,"Teriyaki Chicken Stir-Fry","Japanese",15,10,4.6],[43,"Mango Avocado Salsa","Mexican",10,0,4.1],[44,"Shrimp and Asparagus Stir-Fry","Asian",15,10,4.7],[45,"Italian Margherita Pizza","Italian",20,12,4.7],[46,"Pesto Pasta with Cherry Tomatoes","Italian",15,10,4.3],[47,"Hawaiian Chicken Skewers","Hawaiian",20,15,4.7],[48,"Cucumber Avocado Rolls","Japanese",20,0,4.3],[49,"Mediterranean Chickpea Salad","Mediterranean",15,0,4.7],[50,"Pineapple Coconut Smoothie","Smoothie",10,0,4.4]];
  const tasks = [[1,1,"Read API docs",0],[2,1,"Install requests",1],[3,1,"Save JSON",1],[4,2,"Check status",0],[5,2,"Write a function",1]];
  function createDatabase(SQL) {
    const db = new SQL.Database();
    try {
      db.run("PRAGMA foreign_keys=ON");
      db.run(`CREATE TABLE users(id INTEGER PRIMARY KEY, name TEXT NOT NULL);
        CREATE TABLE tasks(id INTEGER PRIMARY KEY, user_id INTEGER NOT NULL REFERENCES users(id),
          title TEXT NOT NULL, completed INTEGER NOT NULL DEFAULT 0 CHECK(completed IN (0,1)));
        CREATE TABLE recipes(id INTEGER PRIMARY KEY, name TEXT NOT NULL, cuisine TEXT NOT NULL,
          prep_minutes INTEGER, cook_minutes INTEGER, rating REAL);`);
      db.run("BEGIN");
      [[1,"Anna"],[2,"Jānis"],[3,"Līga"]].forEach(r=>db.run("INSERT INTO users VALUES (?,?)",r));
      tasks.forEach(r=>db.run("INSERT INTO tasks VALUES (?,?,?,?)",r));
      recipes.forEach(r=>db.run("INSERT INTO recipes VALUES (?,?,?,?,?,?)",r));
      db.run("COMMIT");
      return db;
    } catch (error) {
      db.close();
      throw error;
    }
  }
  function execute(db, sql) {
    if (typeof sql !== "string" || !sql.trim() || sql.length > 8000) throw new Error("Ievadi SQL (līdz 8000 rakstzīmēm).");
    const results = db.exec(sql);
    return results.map(r=>({columns:r.columns, values:r.values.slice(0,100), total:r.values.length}));
  }
  function formatResults(results) {
    if (!results.length) return "SQL izpildīts (nav rezultātu tabulas).";
    const cell = v => v === null ? "NULL" : (v instanceof Uint8Array ? "[BLOB " + v.length + " baiti]" : String(v).replace(/[\r\n]/g," "));
    return results.map((r,i)=>[
      "Rezultāts " + (i+1) + " · " + r.total + " rindas",
      r.columns.join(" | "),
      ...r.values.map(row=>row.map(cell).join(" | ")),
      ...(r.total > r.values.length ? ["… attēlotas pirmās 100 rindas"] : [])
    ].join("\n")).join("\n\n");
  }
  const api = {createDatabase, execute, formatResults};
  if (typeof module !== "undefined" && module.exports) module.exports=api;
  else root.Lesson10SqlCore=api;
})(typeof self !== "undefined" ? self : globalThis);
