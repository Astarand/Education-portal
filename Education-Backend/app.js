require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", require("express").static("uploads"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/v1", require("./routes/stateCityRoutes"));
app.use("/api/doclocker", require("./routes/dockLockerRoutes"));
app.use("/api/audit", require("./routes/auditRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/enroll", require("./routes/enrollmentRoutes"));
app.use("/api/lessons", require("./routes/lessonRoutes"));
app.use("/api/questions", require("./routes/questionRoutes"));
app.use("/api/exams", require("./routes/examRoutes"));
app.use("/api/results", require("./routes/resultRoutes"));
app.use("/api/batches", require("./routes/batchRoutes"));

//For Admin and SuperAdmin routes
app.use("/api/admin/users", require("./routes/admin/userRoutes"));

try {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`);
  });
} catch (err) {
  console.error(err);
}
