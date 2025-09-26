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


describe("POST /login", () => {
    const userData = {
      firstName: "John",
      lastName: "Doe",
      username: "johndoe",
      email: "john@example.com",
      phone: "0123456789",
      password: "123456",
    };
  
    // beforeAll(async () => {
    //   await request(app).post("/register").send(userData);
    // });
  
    it("should login with email", async () => {
      const agent = request.agent(app);
      const res = await agent
        .post(`${BASE_URL}/login`)
        .send({ identifier: userData.email, password: userData.password });
  
      expect(res.status).toBe(200);
      expect(res.body.user.email).toBe(userData.email);
      expect(res.body.user).not.toHaveProperty("password");
      console.log(res.body.token)
    
    });
  
    it("should login with username", async () => {
      const agent = request.agent(app);
      const res = await agent
        .post(`${BASE_URL}/login`)
        .send({ identifier: userData.username, password: userData.password });
  
      expect(res.status).toBe(200);
      expect(res.body.user.username).toBe(userData.username);
    });
  
    it("should login with phone", async () => {
      const agent = request.agent(app);
      const res = await agent
        .post(`${BASE_URL}/login`)
        .send({ identifier: userData.phone, password: userData.password });
  
      expect(res.status).toBe(200);
      expect(res.body.user.phone).toBe(userData.phone);
    });
  
    it("should fail with wrong password", async () => {
      const res = await request(app)
        .post(`${BASE_URL}/login`)
        .send({ identifier: userData.email, password: "wrongpass" });
  
      expect(res.status).toBe(401);
      expect(res.body.error).toBe("Invalid credentials");
    });
  });
  