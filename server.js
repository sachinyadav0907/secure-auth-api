import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./config/swagger.js";

import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";

import limiter from "./middlewares/limiter.middleware.js";
import notFound from "./middlewares/not-found.middleware.js";
import errorHandler from "./middlewares/error-handler.middleware.js";

import routes from "./routes/index.js";

const app = express();

await connectDB();

app.use(helmet());

app.use(
  cors({
    origin: true,
    credentials: true,
  }),
);

app.use(express.static("public"));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(limiter);

app.use("/api", routes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Server is running...",
  });
});

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec, {
    customSiteTitle: "Secure Auth API Documentation",

    customfavIcon: "/favicon.svg",

    customCss: `
      .swagger-ui .topbar {
    background: #111827;
}

.swagger-ui .topbar-wrapper img {
    display: none;
}

.swagger-ui .topbar-wrapper svg {
    display: none;
}

.swagger-ui .topbar-wrapper::after {
    content: "🔐 Secure Authentication API";
    color: white;
    font-size: 24px;
    font-weight: bold;
    margin-left: 20px;
}
  `,
  }),
);

app.use(notFound);

app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`🚀 Server running on port ${env.PORT}`);
});
