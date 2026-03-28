const express = require('express');
const router = express.Router();

const { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent, searchStudents } = require('../controllers/studentController');
const { validateStudentIdParam, createStudentValidated, updateStudentValidated } = require('../middlewares/studentValidation');

router.get('/students/search', searchStudents);

router.route('/students')
    .get(getAllStudents)
    .post(createStudentValidated, createStudent);
router.route('/students/:studentId')
    .get(validateStudentIdParam, getStudentById)
    .put(validateStudentIdParam, updateStudentValidated, updateStudent)
    .delete(validateStudentIdParam, deleteStudent);

module.exports = router;
