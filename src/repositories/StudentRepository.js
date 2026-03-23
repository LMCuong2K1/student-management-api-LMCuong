// src/repositories/StudentRepository.js
const { createClient } = require('redis');

// 1. Khởi tạo "ống hút" cắm vào Redis (Mặc định nó tự tìm localhost:6379 của Docker)
const client = createClient();

// Bắt lỗi nếu sập
client.on('error', err => console.log('Lỗi kết nối Redis:', err));

// Phải gọi connect thì mới dùng được
client.connect().then(() => console.log(" Đã kết nối Redis thành công!"));

// Tên cái "tủ" chứa toàn bộ sinh viên của mình
const HASH_KEY = 'students';

const StudentRepository = {
    findAll: async () => {
        const data = await client.hGetAll(HASH_KEY);
        return Object.values(data).map(val => JSON.parse(val));
    },
    findById: async (studentId) => {
        const student = await client.hGet(HASH_KEY, studentId);
        return student ? JSON.parse(student) : null;
    },
    create: async (newStudent) => {
        await client.hSet(HASH_KEY, newStudent.studentId, JSON.stringify(newStudent));
        return newStudent;
    },
    update: async (studentId, updatedData) => {
        await client.hSet(HASH_KEY, studentId, JSON.stringify(updatedData));
        return updatedData;
    },
    delete: async (studentId) => {
        const result = await client.hDel(HASH_KEY, studentId);
        return result === 1;
    }
};

module.exports = StudentRepository;