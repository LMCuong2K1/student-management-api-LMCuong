let students = [];

StudentRepository = {
    findAll: () => {
        return students;
    },
    findById: (studentId) => {
        return students.find(student => student.studentId === studentId);
    },
    search: (keyword) => {
        const lowercasedKeyword = keyword.toLowerCase();
        return students.filter(student =>
            student.studentId.toLowerCase().includes(lowercasedKeyword) ||
            student.fullName.toLowerCase().includes(lowercasedKeyword)
        );
    },
    create: (student) => {
        students.push(student);
        return student;
    },
    update: (studentId, updatedStudent) => {
        const index = students.findIndex(student => student.studentId === studentId);
        if (index !== -1) {
            students[index] = { ...students[index], ...updatedStudent };
            return students[index];
        }
        return null;
    },
    delete: (studentId) => {
        const index = students.findIndex(student => student.studentId === studentId);
        if (index !== -1) {
            const deletedStudent = students.splice(index, 1)[0];
            return deletedStudent;
        }
        return false;

    }
}

module.exports = StudentRepository;