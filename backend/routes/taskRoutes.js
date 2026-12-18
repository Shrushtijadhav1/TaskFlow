
const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Task = require("../models/Task");

const allowedFields = [
  "title",
  "description",
  "priority",
  "status",
  "dueDate",
];

const validateTaskData = (data) => {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return "Invalid request data.";
  }

  const invalidField = Object.keys(data).find(
    (field) => !allowedFields.includes(field)
  );

  if (invalidField) {
    return `Invalid field: ${invalidField}.`;
  }

  if (
    Object.prototype.hasOwnProperty.call(data, "title") &&
    (typeof data.title !== "string" || data.title.trim().length < 2)
  ) {
    return "Task title must contain at least 2 characters.";
  }

  if (
    Object.prototype.hasOwnProperty.call(data, "description") &&
    (typeof data.description !== "string" || data.description.length > 500)
  ) {
    return "Description must be text and cannot exceed 500 characters.";
  }

  return null;
};

// GET: Fetch all tasks
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({ message: "Unable to fetch tasks." });
  }
});

// POST: Create a task
router.post("/", async (req, res) => {
  try {
    const validationError = validateTaskData(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const { title, description, priority, status, dueDate } = req.body;

    if (typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        message: "Task title is required.",
      });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description ?? "",
      priority,
      status,
      dueDate: dueDate || null,
    });

    res.status(201).json(task);
  } catch (error) {
    res.status(400).json({
      message: error.message || "Invalid task details.",
    });
  }
});

// PUT: Update a task
router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID." });
    }

    const validationError = validateTaskData(req.body);

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const updates = { ...req.body };

    if (typeof updates.title === "string") {
      updates.title = updates.title.trim();
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updates,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.status(200).json(task);
  } catch (error) {
    res.status(400).json({
      message: error.message || "Unable to update task.",
    });
  }
});

// DELETE: Delete a task
router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid task ID." });
    }

    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found." });
    }

    res.status(200).json({
      message: "Task deleted successfully.",
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to delete task.",
    });
  }
});

module.exports = router;
