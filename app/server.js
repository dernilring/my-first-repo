const express = require("express");
const app = express();
const PORT =3000;

app.get("/health", (req, res) => res.json({ status: "OK" }));

app.get("/data", (req, res) =>
  res.json([
    { id: 1, name: "item1", category: 'a' },
    { id: 2, name: "item2", category: 'b' },
    { id: 3, name: "item3", category: 'a' },
    { id: 4, name: "item4", category: 'b' },
  ])
);
app.listen(PORT, () => console.log(`app running on ${PORT}`));
