const Joi = require('joi');

// Sinh viên phải đủ 18 tuổi.
const maxDate = new Date();

maxDate.setFullYear(maxDate.getFullYear() - 18);

const studentIdParamSchema = Joi.object({
    studentId: Joi.string().required().messages({
        'string.empty': 'Mã sinh viên trên URL không được để trống!',
        'any.required': 'Thiếu mã sinh viên trên URL!'
    })
});

const createStudentSchema = Joi.object({
    studentId: Joi.string().required().messages({
        'string.empty': 'Mã sinh viên không được để trống!',
        'any.required': 'Thiếu trường studentId!'
    }),
    fullName: Joi.string().trim().min(1).required().messages({
        'string.empty': 'Họ tên không được rỗng hoặc chỉ có khoảng trắng!'
    }),
    averageScore: Joi.number().min(0.0).max(10.0).required().messages({
        'number.min': 'Điểm trung bình không được nhỏ hơn 0!',
        'number.max': 'Điểm trung bình không được lớn hơn 10!',
        'number.base': 'Điểm trung bình phải là một con số!'
    }),
    dateOfBirth: Joi.date().iso().max(maxDate).required().messages({
        'date.format': 'Ngày sinh phải đúng định dạng chuẩn YYYY-MM-DD!',
        'date.max': 'Sinh viên chưa đủ 18 tuổi hoặc ngày sinh nằm trong tương lai!'
    }),
    className: Joi.string().required().messages({
        'string.empty': 'Tên lớp không được để trống!'
    })
});

const updateStudentSchema = Joi.object({
    fullName: Joi.string().trim().min(1).messages({
        'string.empty': 'Họ tên không được rỗng hoặc chỉ có khoảng trắng!'
    }),
    averageScore: Joi.number().min(0.0).max(10.0).messages({
        'number.min': 'Điểm trung bình không được nhỏ hơn 0!',
        'number.max': 'Điểm trung bình không được lớn hơn 10!',
        'number.base': 'Điểm trung bình phải là một con số!'
    }),
    dateOfBirth: Joi.date().iso().max(maxDate).messages({
        'date.format': 'Ngày sinh phải đúng định dạng chuẩn YYYY-MM-DD!',
        'date.max': 'Sinh viên chưa đủ 18 tuổi hoặc ngày sinh nằm trong tương lai!'
    }),
    className: Joi.string().messages({
        'string.empty': 'Tên lớp không được để trống!'
    })
}).min(1);

module.exports = {
    validateStudentIdParam: (req, res, next) => {
        const { error } = studentIdParamSchema.validate(req.params);
        if (error) {
            return res.status(400).json({
                success: false,
                errorMessage: error.details[0].message
            });
        }
        next();
    },
    createStudentValidated: (req, res, next) => {
        const { error } = createStudentSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                errorMessage: error.details[0].message
            });
        }
        next();
    },
    updateStudentValidated: (req, res, next) => {
        const { error } = updateStudentSchema.validate(req.body);
        if (error) {
            return res.status(400).json({
                success: false,
                errorMessage: error.details[0].message
            });
        }
        next();
    }
}
