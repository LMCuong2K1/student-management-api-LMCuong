

module.exports = {
    getAllStudents: async (req, res) => {
        try {
            let students = await getStudentService();
            return res.status(200).json({
                success: true,
                students: students
            })
        }
        catch (error) {
            return res.status(400).json({
                success: false,
                errorMessage: error.message
            })
        }
    },
    getStudentById: async (req, res) => {
        try {
            let { studentId } = req.params;
            let student = await getStudentByIdService(studentId);
            if (!student) {
                return res.status(404).json({
                    success: false,
                    errorMessage: "Sinh viên không tồn tại!"
                });
            }
            return res.status(200).json({
                success: true,
                student: student
            })
        }
        catch (error) {
            return res.status(400).json({
                success: false,
                errorMessage: error.message
            });
        }
    },
    createStudent: async (req, res) => {
        try {
            let student = await createStudentService(req.body);
            return res.status(201).json({
                success: true,
                student: student
            })
        }
        catch (error) {
            return res.status(400).json({
                success: false,
                errorMessage: error.message
            })
        }

    },
    updateStudent: async (req, res) => {
        try {
            let { studentId } = req.params;
            let student = await updateStudentService(studentId, req.body);
            if (!student) {
                return res.status(404).json({
                    success: false,
                    errorMessage: "Sinh viên không tồn tại!"
                })
            }
            return res.status(200).json({
                success: true,
                student: student
            })
        }
        catch (error) {
            return res.status(400).json({
                success: false,
                errorMessage: error.message
            })
        }

    },
    deleteStudent: async (req, res) => {
        try {
            const { studentId } = req.params;
            let student = await deleteStudentService(studentId);
            if (!student) {
                return res.status(404).json({
                    success: false,
                    error: "Sinh viên không tồn tại!"
                });
            }
            return res.status(200).json({
                success: true,
                student: student
            })
        }
        catch (error) {
            return res.status(400).json({
                success: false,
                errorMessage: error.message
            })
        }
    }
}