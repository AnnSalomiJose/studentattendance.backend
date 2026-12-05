const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({

    employee: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Employee',
        required: true
    },

    date: {
        type: Date,
        required: true
    },

    status: {
        type: String,
        enum: ['Present', 'Absent', 'Half Day', 'Leave'],
        required: true
    },

    checkIn: {
        type: String,
        default: null
    },

    checkOut: {
        type: String,
        default: null
    }

}, {
    timestamps: true
});


const Attendance = mongoose.model('Attendance', attendanceSchema);

module.exports = Attendance;