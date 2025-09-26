import request from "supertest";
import { AppDataSource } from "../../src/data-source";
import app from "../../src/app"; // Express app

beforeAll(async () => {
  await AppDataSource.initialize();
});

afterAll(async () => {
  await AppDataSource.destroy();
});

const BASE_URL = "/api/v1/addons";

describe("AddonController CRUD", () => {
  let createdId: number;

  it("GET /addons => should return list", async () => {
    const res = await request(app).get(BASE_URL);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("POST /addons => should create new addon", async () => {
    const res = await request(app)
      .post(BASE_URL)
      .send({
        name: "Extra Bed",
        basePrice: 50,
        description: "An extra bed for your room",
        isActive: true,
      });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");
    expect(res.body.name).toBe("Extra Bed");
    createdId = res.body.id;
  });

  it("PUT /addons/:id => should update addon", async () => {
    const res = await request(app)
      .put(`${BASE_URL}/${createdId}`)
      .send({
        name: "Extra Bed Updated",
        basePrice: 60,
        description: "Updated description",
        isActive: false,
      });

    expect(res.status).toBe(200);
    expect(res.body.name).toBe("Extra Bed Updated");
    expect(res.body.basePrice).toBe(60);
  });

  it("DELETE /addons/:id => should soft delete addon", async () => {
    const res = await request(app).delete(`${BASE_URL}/${createdId}`);
    expect(res.status).toBe(200);
    expect(res.body.message).toContain(`${createdId}`);
  });
});