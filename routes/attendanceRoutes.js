const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

const {markAttendance, getAttendance, getAttendanceById, updateAttendance,deleteAttendance} = require('../controllers/attendanceController');

router.post('/attendance', authMiddleware,markAttendance);

router.get('/attendance',authMiddleware, getAttendance);

router.get('/attendance/:id',authMiddleware, getAttendanceById);

router.put('/attendance/:id',authMiddleware, updateAttendance);

router.delete('/attendance/:id',authMiddleware, deleteAttendance);

module.exports = router;