const studentRepository = require('../repositories/studentRepository');
const Student = require('../models/Student');

const studentService = {
    getAllStudents: async () => {
        return await studentRepository.findAll();
    },

    getStudentById: async (studentId) => {
        return await studentRepository.findById(studentId);
    },

    searchStudents: async (keyword) => {
        return await studentRepository.search(keyword);
    },

    createStudent: async (studentData) => {
        const existingStudent = await studentRepository.findById(studentData.studentId);
        if (existingStudent) {
            throw new Error('Mã sinh viên đã tồn tại!');
        }
        const newStudent = new Student(
            studentData.studentId,
            studentData.fullName,
            studentData.dateOfBirth,
            studentData.averageScore,
            studentData.className
        );

        return await studentRepository.create(newStudent);
    },

    updateStudent: async (studentId, updateData) => {
        const studentToUpdate = await studentRepository.findById(studentId);
        if (!studentToUpdate) {
            return null;
        }
        const updatedStudent = { ...studentToUpdate, ...updateData };

        return await studentRepository.update(studentId, updatedStudent);
    },

    deleteStudent: async (studentId) => {
        const studentToDelete = await studentRepository.findById(studentId);
        if (!studentToDelete) {
            return null;
        }
        const success = await studentRepository.delete(studentId);
        return success ? studentToDelete : null;
    }

};

module.exports = studentService;