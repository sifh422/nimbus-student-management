const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// GET all students
router.get('/', studentController.getAllStudents);

// GET add student form
router.get('/add', studentController.renderAddForm);

// POST create student
router.post('/', studentController.createStudent);

// GET edit student form
router.get('/edit/:id', studentController.renderEditForm);

// GET single student
router.get('/:id', studentController.getStudent);

// POST update student
router.post('/update/:id', studentController.updateStudent);

// GET delete student
router.get('/delete/:id', studentController.deleteStudent);

module.exports = router;