const mongoose = require('mongoose');
const employeeSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true,
        maxlength: [100, 'Full name should not be more than 100 characters'],
    },
    department: {
        type: String,
        default: 'General',
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    hireDate: {
        type: Date,
    },
},
{
    timestamps: true
}
);
module.exports = mongoose.model('Employee', employeeSchema);