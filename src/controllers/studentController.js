const studentService = require('../services/studentService');

module.exports = {
    getAllStudents: async (req, res) => {
        try {
            const students = await studentService.getAllStudents();
            return res.status(200).json({
                success: true,
                students: students
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                errorMessage: error.message
            });
        }
    },
    getStudentById: async (req, res) => {
        try {
            const { studentId } = req.params;
            const student = await studentService.getStudentById(studentId);
            if (!student) {
                return res.status(404).json({
                    success: false,
                    errorMessage: "Sinh viên không tồn tại!"
                });
            }
            return res.status(200).json({
                success: true,
                student: student
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                errorMessage: error.message
            });
        }
    },
    createStudent: async (req, res) => {
        try {
            const student = await studentService.createStudent(req.body);
            return res.status(201).json({
                success: true,
                student: student
            });
        } catch (error) {
            return res.status(400).json({
                success: false,
                errorMessage: error.message
            });
        }

    },
    updateStudent: async (req, res) => {
        try {
            const { studentId } = req.params;
            const student = await studentService.updateStudent(studentId, req.body);
            if (!student) {
                return res.status(404).json({
                    success: false,
                    errorMessage: "Sinh viên không tồn tại!"
                });
            }
            return res.status(200).json({
                success: true,
                student: student
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                errorMessage: error.message
            });
        }

    },
    deleteStudent: async (req, res) => {
        try {
            const { studentId } = req.params;
            const deletedStudent = await studentService.deleteStudent(studentId);
            if (!deletedStudent) {
                return res.status(404).json({
                    success: false,
                    errorMessage: "Sinh viên không tồn tại!"
                });
            }
            return res.status(200).json({
                success: true,
                message: "Xoá sinh viên thành công!",
                student: deletedStudent
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                errorMessage: error.message
            });
        }
    },
    searchStudents: async (req, res) => {
        try {
            const { q } = req.query;
            if (!q) {
                return res.status(400).json({
                    success: false,
                    errorMessage: "Thiếu từ khóa tìm kiếm (query param 'q')!"
                });
            }
            const students = await studentService.searchStudents(q);
            return res.status(200).json({
                success: true,
                students: students
            });
        } catch (error) {
            return res.status(500).json({
                success: false,
                errorMessage: error.message
            });
        }
    }
}