import request, { SuperTest, Test } from "supertest";
import { describe, expect, test, beforeAll, afterAll } from "@jest/globals";
import { Server } from "http";
import { Express } from "express";
import { createApp } from "../../src/app";


// Test end points api
describe("Test end points API Gateway", () => {
    // Vars for the server
    let app: Express | null = null;
    let server: Server | null = null;
    let api: SuperTest<Test> | null = null;
    const port = 6000;

    // Start the server
    beforeAll(() => {
        // Ensure the server is started before any tests run
        app = createApp();
        if (app) {
            server = app.listen(port);
            api = request(app) as unknown as SuperTest<Test>;
        }
    });

    // Test the end points
    test("GET /", async () => {
        if (api) {
            const response = await api.get("/");
            expect(response.status).toBe(200);
            expect(response.text).toBe("Hello World!");
        }
    });

    // Test the end point /api/v1/auth/login
    test("POST /api/v1/auth/login", async () => {
        if (api) {
            const response = await api.post("/api/v1/auth/login").send({
                email: "thenowrock@gmail.com",
                password: "thenowrock20"
            });
            expect(response.status).toBe(200);
            expect(response.body).toHaveProperty("bearerToken");
        }
    });

    // Test the end point /api/v1/auth/register
    test("POST /api/v1/auth/register", async () => {
        if (api) {
            const response = await api.post("/api/v1/auth/register").send({
                username: "Sarah",
                email: "sarah@gmail.com",   
                password: "sarah20",
                typeProfile: "student"
            });
            expect(response.status).toBe(201);
        }
    });

    // Close the server
    afterAll((done) => {
        // Close the server and perform cleanup after all tests are done
        if (server) {
            server.close(done);
        }
    });
});