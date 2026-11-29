import express from "express";

const app = express();
const PORT = 8000;

app.use(express.json());

app.get("/", (req, res) => {
  res.send("backend says hello");
});

const students = [
  { id: 1, name: "Rahul", course: "Computing" },
  { id: 2, name: "Rohan", course: "Computing" },
  { id: 3, name: "Alina", course: "Computing" },
  { id: 4, name: "Roohi", course: "Computing" },
];
let nxtId = Math.max(...students.map((student) => student.id)) + 1;

app.get("/api/students", (req, res) => {
  res.json(students);
});

app.get("/api/students/:id", (req, res) => {
  const id = Number(req.params.id);
  const student = students.find((s) => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "student not found" });
  }

  res.json(student);
});

app.post("/api/studCreate", (req, res) => {
  const { name, course } = req.body;

  if (!name || !course) {
    return res.status(400).json({ message: "name and course are required" });
  }

  const newStudent = {
    id: nxtId++,
    name,
    course,
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "class",
    version: "v1.1.0",
  });
});

app.listen(PORT, () => {
  console.log(`server started on port ${PORT}`);
});
