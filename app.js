const express = require("express");
const app = express();
app.get("/", (req, res) => {
  res.send("Home page");
});
app.get("/about", (req, res) => {
  res.send("About page");
});
app.get("/contact", (req, res) => {
  res.send("Contact page");
});
app.get("/services", (req, res) => {
  res.send("Services page");
});
app.get("/products", (req, res) => {
  res.send("Products page");
}); 
app.get("/blog", (req, res) => {
  res.send("Blog page");
}); 
app.get("/careers", (req, res) => {
  res.send("Careers page");
}   );
app.listen(3000, () => {
  console.log("Server started");
});