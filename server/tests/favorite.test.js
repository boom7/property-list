import request from "supertest";
import express from "express";
import mongoose from "mongoose";
import favoriteRoutes from "../routes/favoriteRoutes.js";

const app = express();
app.use(express.json());
app.use("/api/favorites", favoriteRoutes);

beforeAll(async () => {
  // connect to an in-memory MongoDB
  await mongoose.connect("mongodb://127.0.0.1:27017/test-favorites", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
});

afterAll(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.connection.close();
});

describe("Favorites API", () => {
  const userId = "user1";
  const propertyId = "123";

  it("should toggle a property as favorite", async () => {
    const res = await request(app)
      .post(`/api/favorites/${userId}`)
      .send({ propertyId });

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.favorites)).toBe(true);
    expect(res.body.favorites).toContain(propertyId);
  });

  it("should return favorites for a user", async () => {
    const res = await request(app).get(`/api/favorites/${userId}`);

    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.favorites)).toBe(true);
    expect(res.body.favorites).toContain(propertyId);
  });
});
