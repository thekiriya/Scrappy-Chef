import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config(); // loads variables from .env

const app = express();
const PORT = 3000;

// calls this proxy on any local port
app.use(cors());

// test route 
app.get("/", (req, res) => {
  res.send("Scrappy Chef proxy is running.");
});

// endpoint
app.get("/api/recipes", async (req, res) => {
  try {
    // Take the query string the browser sent and forward it to Spoonacular
    const params = new URLSearchParams(req.query);
    params.set("apiKey", process.env.SPOONACULAR_API_KEY);

    const spoonacularUrl =
      `https://api.spoonacular.com/recipes/complexSearch?${params.toString()}`;

    const response = await fetch(spoonacularUrl);
    const data = await response.json();

    // spoonacular error communication 
    if (!response.ok) {
      return res.status(response.status).json(data);
    }

    res.json(data);
  } catch (error) {
    console.error("Proxy error:", error);
    res.status(500).json({ error: "Something went wrong on the proxy." });
  }
});

app.listen(PORT, () => {
  console.log(`Proxy running at http://localhost:${PORT}`);
});