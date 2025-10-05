const Student = require('../models/Student');

// Get all students
exports.getAllStudents = async (req, res) => {
  try {
    const students = await Student.find();
    res.render('index', { students });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single student
exports.getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.render('student', { student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create new student
exports.createStudent = async (req, res) => {
  const { name, age, course } = req.body;
  
  try {
    const student = new Student({
      name,
      age,
      course
    });
    
    await student.save();
    res.redirect('/students');
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Update student
exports.updateStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    const { name, age, course } = req.body;
    
    student.name = name || student.name;
    student.age = age || student.age;
    student.course = course || student.course;
    
    await student.save();
    res.redirect('/students');
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete student
exports.deleteStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    await Student.findByIdAndDelete(req.params.id);
    res.redirect('/students');
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Render add student form
exports.renderAddForm = (req, res) => {
  res.render('add');
};

// Render edit student form
exports.renderEditForm = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    res.render('edit', { student });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};