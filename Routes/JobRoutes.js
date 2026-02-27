const express = require("express");
const { createJob, getJobs, getEmployerJobs } = require("../Controllers/JobController");
const { protect } = require("../MiddleWare/AuthMiddleware"); // ✅ middleware import

const router = express.Router();

// ✅ Employer posts a job (protected)
router.post("/postjob", protect, createJob);

// ✅ Workers see available jobs (public)
router.get("/getjob", getJobs);

// ✅ Employer sees their own jobs (protected)
router.get("/myjobs", protect, getEmployerJobs);

module.exports = router;
