
const express = require('express');
const router = express.Router();

const studentController = require('../controller/studentController')

router.post('/add',studentController.createStudent);

router.get('/all',studentController.getAllStudents);

router.post('/addingStudentWithCard',studentController.addValuestoStudentAndIdentityTable)

module.exports=router;