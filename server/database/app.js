const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const port = 3030;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const dataDir = path.join(__dirname, "data");
const reviewsFile = path.join(dataDir, "reviews.json");
const dealershipsFile = path.join(dataDir, "dealerships.json");

const loadReviews = () => JSON.parse(fs.readFileSync(reviewsFile, "utf8")).reviews;
const loadDealerships = () =>
  JSON.parse(fs.readFileSync(dealershipsFile, "utf8")).dealerships;
const saveReviews = (reviews) => {
  fs.writeFileSync(reviewsFile, JSON.stringify({ reviews }, null, 2));
};

app.get("/", async (req, res) => {
  res.send("Welcome to the Dealership and Reviews API");
});

app.get("/fetchReviews", async (req, res) => {
  try {
    res.json(loadReviews());
  } catch (error) {
    res.status(500).json({ error: "Error fetching documents" });
  }
});

app.get("/fetchReviews/dealer/:id", async (req, res) => {
  try {
    const documents = loadReviews().filter(
      (review) => Number(review.dealership) === Number(req.params.id)
    );
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: "Error fetching documents" });
  }
});

app.get("/fetchDealers", async (req, res) => {
  try {
    res.json(loadDealerships());
  } catch (error) {
    res.status(500).json({ error: "Error fetching dealerships" });
  }
});

app.get("/fetchDealers/:state", async (req, res) => {
  try {
    if (req.params.state === "All") {
      return res.json(loadDealerships());
    }
    const documents = loadDealerships().filter(
      (dealer) => dealer.state.toLowerCase() === req.params.state.toLowerCase()
    );
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: "Error fetching dealerships by state" });
  }
});

app.get("/fetchDealer/:id", async (req, res) => {
  try {
    const documents = loadDealerships().filter(
      (dealer) => Number(dealer.id) === Number(req.params.id)
    );
    res.json(documents);
  } catch (error) {
    res.status(500).json({ error: "Error fetching dealer" });
  }
});

app.post("/insert_review", async (req, res) => {
  try {
    const data = req.body;
    const reviews = loadReviews();
    const newId =
      reviews.reduce((maxId, review) => Math.max(maxId, review.id), 0) + 1;
    const savedReview = {
      id: newId,
      name: data.name,
      dealership: Number(data.dealership),
      review: data.review,
      purchase: Boolean(data.purchase),
      purchase_date: data.purchase_date,
      car_make: data.car_make,
      car_model: data.car_model,
      car_year: Number(data.car_year),
    };
    reviews.push(savedReview);
    saveReviews(reviews);
    res.json(savedReview);
  } catch (error) {
    console.log(error);
    res.status(500).json({ error: "Error inserting review" });
  }
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
