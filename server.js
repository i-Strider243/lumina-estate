// server.js
import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import process from "process";

dotenv.config();
const app = express();
const PORT = 5000;

// Example route to fetch property data from Zillow Public Records API
app.get("/api/property/:zpid", async (req, res) => {
  const { zpid } = req.params;

  try {
    const response = await fetch(
      `https://api.zillowgroup.com/public-records/v1/property/${zpid}`,
      {
        headers: {
          "Authorization": `Bearer ${process.env.ZILLOW_API_KEY}`,
          "Accept": "application/json"
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Error fetching Zillow data: ${response.statusText}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch property data" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

// server.js (add this alongside your property/:zpid route)

app.get("/api/properties", async (req, res) => {
  const { city, state, limit = 10 } = req.query;

  try {
    const response = await fetch(
      `https://api.zillowgroup.com/public-records/v1/properties?city=${city}&state=${state}&limit=${limit}`,
      {
        headers: {
          "Authorization": `Bearer ${process.env.ZILLOW_API_KEY}`,
          "Accept": "application/json"
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Error fetching Zillow data: ${response.statusText}`);
    }

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to fetch property list" });
  }
});
// Usage example: GET /api/properties?city=Phoenix&state=AZ&limit=20