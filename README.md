# REST API Quản lý Sinh viên

Đây là một dự án RESTful API được xây dựng bằng Node.js và Express để quản lý thông tin sinh viên. Dự án tuân thủ nghiêm ngặt theo mô hình kiến trúc 3 lớp (3-layer Architecture).

## Các công nghệ sử dụng

- **Node.js**: Môi trường thực thi JavaScript phía server.
- **Express.js**: Framework web cho Node.js.
- **Joi**: Thư viện để validate dữ liệu đầu vào.
- **Nodemon**: Tự động khởi động lại server khi có thay đổi code trong môi trường development.

## Kiến trúc 3 lớp

Dự án được cấu trúc theo 3 lớp rõ ràng:

1.  **Presentation Layer (`/src/routes`, `/src/controllers`)**: Xử lý các request HTTP và response trả về cho client.
2.  **Business Logic Layer (`/src/services`)**: Chứa toàn bộ logic nghiệp vụ của ứng dụng (kiểm tra dữ liệu, tính toán, v.v.).
3.  **Data Access Layer (`/src/repositories`)**: Chịu trách nhiệm giao tiếp với nguồn dữ liệu (trong bài này là một mảng trong RAM).

## Hướng dẫn cài đặt và sử dụng

### Yêu cầu

- Node.js (phiên bản 14.x trở lên)
- npm (thường đi kèm với Node.js)

### Cài đặt

1.  Clone repository này về máy của bạn:
    ```bash
    git clone <your-repository-url>
    ```

2.  Di chuyển vào thư mục dự án:
    ```bash
    cd textstudent-management-api
    ```

3.  Cài đặt các dependencies:
    ```bash
    npm install
    ```

### Chạy ứng dụng

- Để chạy ở chế độ development (tự động khởi động lại khi có thay đổi):
  ```bash
  npm run dev
  ```

- Để chạy ở chế độ production:
  ```bash
  npm run start
  ```

Ứng dụng sẽ chạy trên cổng `3000` theo mặc định.

## Danh sách các API Endpoints

Base URL: `http://localhost:3000/api`

---

### 1. Lấy danh sách tất cả sinh viên

- **Method**: `GET`
- **Endpoint**: `/students`
- **Ví dụ (cURL)**:
  ```bash
  curl -X GET http://localhost:3000/api/students
  ```
- **Response thành công (200 OK)**:
  ```json
  {
    "success": true,
    "students": [
      {
        "studentId": "B21DCCN001",
        "fullName": "Nguyễn Văn A",
        "dateOfBirth": "2003-01-15",
        "averageScore": 8.5,
        "className": "K64-CNTT-A"
      }
    ]
  }
  ```

---

### 2. Lấy thông tin một sinh viên theo `studentId`

- **Method**: `GET`
- **Endpoint**: `/students/:studentId`
- **Ví dụ (cURL)**:
  ```bash
  curl -X GET http://localhost:3000/api/students/B21DCCN001
  ```
- **Response thành công (200 OK)**:
  ```json
  {
    "success": true,
    "student": {
      "studentId": "B21DCCN001",
      "fullName": "Nguyễn Văn A",
      "dateOfBirth": "2003-01-15",
      "averageScore": 8.5,
      "className": "K64-CNTT-A"
    }
  }
  ```
- **Response thất bại (404 Not Found)**:
  ```json
  {
    "success": false,
    "errorMessage": "Sinh viên không tồn tại!"
  }
  ```

---

### 3. Thêm sinh viên mới

- **Method**: `POST`
- **Endpoint**: `/students`
- **Body (raw/json)**:
  ```json
  {
    "studentId": "B21DCCN002",
    "fullName": "Trần Thị B",
    "dateOfBirth": "2003-05-20",
    "averageScore": 9.1,
    "className": "K64-CNTT-B"
  }
  ```
- **Response thành công (201 Created)**:
  ```json
  {
    "success": true,
    "student": {
      "studentId": "B21DCCN002",
      "fullName": "Trần Thị B",
      "dateOfBirth": "2003-05-20",
      "averageScore": 9.1,
      "className": "K64-CNTT-B"
    }
  }
  ```

---

### 4. Cập nhật thông tin sinh viên

- **Method**: `PUT`
- **Endpoint**: `/students/:studentId`
- **Body (raw/json)**:
  ```json
  {
    "averageScore": 9.5
  }
  ```
- **Response thành công (200 OK)**:
  ```json
  {
    "success": true,
    "student": {
      "studentId": "B21DCCN002",
      "fullName": "Trần Thị B",
      "dateOfBirth": "2003-05-20",
      "averageScore": 9.5,
      "className": "K64-CNTT-B"
    }
  }
  ```

---

### 5. Xóa sinh viên

- **Method**: `DELETE`
- **Endpoint**: `/students/:studentId`
- **Response thành công (200 OK)**:
  ```json
  {
    "success": true,
    "message": "Xoá sinh viên thành công!",
    "student": {
      "studentId": "B21DCCN002",
      "fullName": "Trần Thị B",
      "dateOfBirth": "2003-05-20",
      "averageScore": 9.5,
      "className": "K64-CNTT-B"
    }
  }
  ```

---

### 6. Tìm kiếm sinh viên

- **Method**: `GET`
- **Endpoint**: `/students/search?q=<keyword>`
- **Ví dụ (cURL)**:
  ```bash
  curl -X GET "http://localhost:3000/api/students/search?q=Văn"
  ```
- **Response thành công (200 OK)**:
  ```json
  {
    "success": true,
    "students": [
      {
        "studentId": "B21DCCN001",
        "fullName": "Nguyễn Văn A",
        "dateOfBirth": "2003-01-15",
        "averageScore": 8.5,
        "className": "K64-CNTT-A"
      }
    ]
  }
  ```
