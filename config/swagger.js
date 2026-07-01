import swaggerJsdoc from "swagger-jsdoc";

const options = {
  definition: {
    openapi: "3.0.0",

    info: {
      title: "Secure Authentication & Authorization API",
      version: "1.0.0",
      description: `
A secure REST API for authentication and user management built with Node.js, Express.js, and MongoDB.

Features include:

• JWT Authentication
• Refresh Token Rotation
• HttpOnly Cookies
• Email OTP Verification
• Password Reset
• Role-Based Access Control (RBAC)
• Input Validation
• Rate Limiting
• Swagger API Documentation

Portfolio: https://sachin-dev-phi.vercel.app
GitHub: https://github.com/sachinyadav0907
LinkedIn: https://www.linkedin.com/in/sachinyadav0907
`,

      contact: {
        name: "Sachin",
        email: "ysachin8600@gmail.com",
        url: "https://sachin-dev-phi.vercel.app",
      },

      license: {
        name: "MIT",
      },
    },

    tags: [
      {
        name: "Authentication",
        description: "Authentication and authorization endpoints",
      },
      {
        name: "User",
        description: "Authenticated user operations",
      },
      {
        name: "Admin",
        description: "Administrator operations",
      },
    ],

    servers: [
      {
        url: process.env.BASE_URL,
      },
    ],

    security: [
      {
        bearerAuth: [],
      },
    ],

    externalDocs: {
      description: "GitHub Repository",
      url: "https://github.com/sachinyadav0907/secure-auth-api",
    },

    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
          description:
            "Paste only the JWT token. Do not include the 'Bearer' prefix.",
        },
      },
    },
  },

  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

export default swaggerSpec;
