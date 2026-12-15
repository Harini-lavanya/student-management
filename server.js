const express = require("express");
const mongoose = require("mongoose");
const Student = require("./models/Student");
const app = express();
const PORT = 5000;
// Middleware
app.use(express.json());

app.use(express.static("public"));
// MongoDB Connection
mongoose.connect("mongodb+srv://jeevitha1997:jeevitha1997@cluster0.5fuyzpa.mongodb.net/studentDB")
    .then(() => {
        console.log("MongoDB Connected");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error);
    });
// GET - Get all students
app.get("/api/students", async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({
            message: "Error getting students"
        });
    }

});
// POST - Add student
app.post("/api/students", async (req, res) => {

    try {
        const student = new Student({
            name: req.body.name,
            age: req.body.age,
            department: req.body.department

        });
        const savedStudent = await student.save();
        res.json({
            message: "Student added successfully",
            student: savedStudent
        });
    } catch (error) {
        res.status(500).json({
            message: "Error adding student"
        });
    }
});

// PUT - Update student
app.put("/api/students/:id", async (req, res) => {
    try {
        const updatedStudent =
            await Student.findByIdAndUpdate(
                req.params.id,
                {
                    name: req.body.name,
                    age: req.body.age,
                    department: req.body.department
                },
                { new: true }
            );
        res.json({
            message: "Student updated successfully",
            student: updatedStudent
        });
    } catch (error) {
        res.status(500).json({
            message: "Error updating student"
        });
    }
});
// DELETE - Delete student
app.delete("/api/students/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting student"
        });
    }
});
// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);

});
