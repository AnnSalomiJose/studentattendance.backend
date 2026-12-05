const Attendance = require('../models/attendanceModel');

// Mark Attendance
const markAttendance = async (req, res) => {
    try {
        const { employee, date, status, checkIn, checkOut } = req.body;

        const attendance = await Attendance.create({ employee, date, status,checkIn, checkOut });

        res.status(201).json({ message: 'Attendance marked successfully', attendance });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.find()
            .populate('employee');

        res.status(200).json(attendance);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const getAttendanceById = async (req, res) => {
    try {
        const attendance = await Attendance.findById(req.params.id)
            .populate('employee');

        if (!attendance) {
            return res.status(404).json({
                message: 'Attendance not found'
            });
        }

        res.status(200).json(attendance);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        if (!attendance) {
            return res.status(404).json({
                message: 'Attendance not found'
            });
        }

        res.status(200).json({
            message: 'Attendance updated successfully',
            attendance
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const deleteAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.findByIdAndDelete(req.params.id);

        if (!attendance) {
            return res.status(404).json({
                message: 'Attendance not found'
            });
        }

        res.status(200).json({
            message: 'Attendance deleted successfully'
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {markAttendance, getAttendance, getAttendanceById, updateAttendance,
    deleteAttendance
};