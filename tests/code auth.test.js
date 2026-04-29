const request = require("supertest");
const app = require("../src/app");

describe("Auth API", () => {

  test("Register new user", async () => {

    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "testuser3",
        email: `test${Date.now()}@mail.com`, // ✅ FIX
        password: "123456"
      });

    console.log(res.body); // optional debug

    expect(res.statusCode).toBe(201);
  });
  //  Add more tests for login, token validation, etc.

});