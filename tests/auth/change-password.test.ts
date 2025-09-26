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

describe("POST /change-password", () => {
  let token: string = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImlhdCI6MTc1ODI5OTE1N30.7iRn6jvrSOF09UZ-3GL0RvWcGQCE5c3W0OVTZ4cab0w";
  const userData = {
    firstName: "Alice",
    lastName: "Smith",
    username: "alicesmith",
    email: "alice@example.com",
    phone: "01234567890",
    password: "oldpass123",
  };

  it("should fail if oldPassword is wrong", async () => {
    const res = await request(app)
      .post(`${BASE_URL}/change-password`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        oldPassword: "wrongpass",
        newPassword: "newpass456",
      });

    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/old password/i);
  });

  it("should change password successfully", async () => {
    const res = await request(app)
      .post(`${BASE_URL}/change-password`)
      .set("Authorization", `Bearer ${token}`) 
      .send({
        oldPassword: "123456",
        newPassword: "newpass123",
      });

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Password changed successfully");
  });



  it("should fail if missing fields", async () => {
    const res = await request(app)
      .post(`${BASE_URL}/change-password`)
      .set("Authorization", `Bearer ${token}`)
      .send({
        oldPassword: "oldpass123",
      });

    expect(res.status).toBe(400);
  });

  it("should fail if JWT is invalid", async () => {
    const res = await request(app)
      .post(`${BASE_URL}/change-password`)
      .set("Authorization", `Bearer123${token}`)
      .send({
        oldPassword: "oldpass123",
        newPassword: "newpass456",
      });

    expect(res.status).toBe(401);
  });
});
