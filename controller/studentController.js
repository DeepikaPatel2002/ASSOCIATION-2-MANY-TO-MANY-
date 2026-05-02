
const {Student,IdentityCard} = require('../models/index');

exports.createStudent = async (req,res)=>{

    try{

        const{name,email,cardNo} = req.body;

        const newStudent = await Student.create({

            name:name,
            email:email,
            IdentityCard:{
                
                include:[IdentityCard]
            }
        });
         res.status(201).json({message : "Student and card created",data:newStudent})
    }
    catch(err){
        res.status(500).json({error:err.message});
    }
}

exports.getAllStudents = async (req,res)=>{

     try{

         const students = await Student.findAll({
            include:IdentityCard
         })
         res.status(200).json(students);
     }
     catch(err){
        res.status(500).send({error:err.message});
     }
}

exports.addValuestoStudentAndIdentityTable= async (req,res)=>{

     try{
        const student = await Student.create(req.body.student);
        const idCard = await IdentityCard.create({
            ...req.body.IdentityCard,
            studentId:student.id
        })
        res.status(201).json({student,idCard})
     }
     catch(error){
        res.status(500).json({error:error.message})
     }
}