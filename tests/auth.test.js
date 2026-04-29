const request = require("supertest");
const app = require("../src/app");

describe("Auth API", () => {

  test("Register user", async () => {
    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "testuser1",
        email: `test${Date.now()}@mail.com`,
        password: "123456"
      });

    expect(res.statusCode).toBe(201);
  });

});