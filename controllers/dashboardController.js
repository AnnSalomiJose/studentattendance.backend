
const Employee = require('../models/employeeModel');
const Attendance = require('../models/attendanceModel');

const getDashboard = async (req, res) => {
    try {
        const totalEmployees = await Employee.countDocuments();

        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        const present = await Attendance.countDocuments({
            status: 'Present',
            date: { $gte: today, $lt: tomorrow }
        });

        const absent = await Attendance.countDocuments({
            status: 'Absent',
            date: { $gte: today, $lt: tomorrow }
        });

        const halfDay = await Attendance.countDocuments({
            status: 'Half Day',
            date: { $gte: today, $lt: tomorrow }
        });

        const leave = await Attendance.countDocuments({
            status: 'Leave',
            date: { $gte: today, $lt: tomorrow }
        });

        res.status(200).json({
            totalEmployees,
            present,
            absent,
            halfDay,
            leave
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getDashboard };
