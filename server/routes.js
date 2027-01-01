import { Router } from "express";
import Job from "./Job.js";

const router = Router();
// Only these fields can be set by the client
const pick = ({ company, role, status } = {}) => ({ company, role, status });
const notFound = (res) => res.status(404).json({ message: "Job not found" });

router.get("/", async (req, res) => {
  res.json(await Job.find().sort({ createdAt: -1 }));
});

router.post("/", async (req, res) => {
  res.status(201).json(await Job.create(pick(req.body)));
});

router.put("/:id", async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return notFound(res);
  const changes = Object.entries(pick(req.body)).filter(([, v]) => v !== undefined);
  job.set(Object.fromEntries(changes));
  res.json(await job.save());
});

router.delete("/:id", async (req, res) => {
  const job = await Job.findByIdAndDelete(req.params.id);
  if (!job) return notFound(res);
  res.status(204).end();
});

export default router;
