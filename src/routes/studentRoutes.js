const express = require('express');
const router = express.Router();

const { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent } = require('../controllers/studentController');

router.route('students')
    .get(getAllStudents)
    .post(createStudent);
router.route('students/:studentId')
    .get(getStudentById)
    .put(updateStudent)
    .delete(deleteStudent);

module.exports = router;
