const Job = require("../Models/JobModel");

// ✅ Create Job (Token se employerId aayega)
exports.createJob = async (req, res) => {
  try {
    const { category, tasks, city, area, description, totalSalary } = req.body;

    // Token se employerId lena
    const employerId = req.user._id;

    const job = new Job({
      employerId,  // ✅ ab hardcode nahi hai
      category,
      tasks,
      city,
      area,
      description,
      totalSalary,
    });

    await job.save();
    res.status(201).send({ success: true, job });
  } catch (error) {
    console.log(error);
    res.status(500).send({ success: false, message: "Failed to post job" });
  }
};

// ✅ Get all open jobs
exports.getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ status: "open" }).populate("employerId", "name email phone");
    res.status(200).send({ success: true, jobs });
  } catch (error) {
    res.status(500).send({ success: false, message: "Error fetching jobs" });
  }
};

// ✅ Employer's posted jobs (token se employer ke jobs)
exports.getEmployerJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ employerId: req.user._id });
    res.status(200).send({ success: true, jobs });
  } catch (error) {
    res.status(500).send({ success: false, message: "Error fetching employer jobs" });
  }
};
