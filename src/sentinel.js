import express from "express";

const app = express();

app.use(express.json());

app.post("/check-policy", (req, res) => {
  res.json({
    allowed: true
  });
});

app.listen(3002);
