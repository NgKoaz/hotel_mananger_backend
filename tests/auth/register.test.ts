import request from "supertest";
import { AppDataSource } from "../../src/data-source";
import app from "../../src/app"; // Express app

beforeAll(async () => {
  await AppDataSource.initialize();
});

afterAll(async () => {
  await AppDataSource.destroy();
});

const BASE_URL = "/api/v1/auth";

describe("POST /register", () => {
  it("should create a new user", async () => {
    const res = await request(app)
      .post(`${BASE_URL}/register`)
      .send({
        firstName: "John",
        lastName: "Doe",
        username: "johndoe",
        email: "john@example.com",
        phone: "0123456789",
        password: "123456",
      });

    expect(res.status).toBe(201);
    expect(res.body.user).toHaveProperty("id");
    expect(res.body.user).not.toHaveProperty("password"); // password không trả về
    expect(res.body.token).toBeDefined();
  });

  it("should fail if email already exists", async () => {
    const res = await request(app)
      .post(`${BASE_URL}/register`)
      .send({
        firstName: "John",
        lastName: "Doe",
        username: "johndoe2",
        email: "john@example.com", // trùng email
        phone: "0987654321",
        password: "123456",
      });

    expect(res.status).toBe(400);
    expect(res.body.errors).toContain("Email already exists");
  });
});
