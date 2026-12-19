const express = require('express');
const Employee=require('../model/employee');
const router = express.Router();


//create employee
router.post('/', async (req, res,next) =>{
    try{
        const employee =await Employee.create(req.body);
        res.status(201).json(employee);
    } catch (error) {
        next(error);
    }
});

//read all employee
router.get('/', async (req, res,next) =>{
    try{

        const filter={};
        if(req.query.active!==undefined){
            filter.isActive=req.query.active==="true"
        }
        const employee =await Employee.find(filter);
        res.status(201).json(employee);
    } catch (error) {
        next(error);
    }
});

//read all employee
router.get('/:id', async (req, res,next) =>{
    try{

      
        
        const employee =await Employee.findById(req.params.id);
        if(!employee){
            return res.status(404).json({message: 'Employee not found'})
        }
        res.status(201).json(employee);
    } catch (error) {
        next(error);
    }
});

//delete employee by id
router.delete('/:id', async (req, res,next) => {
    try {
        const employee = await Employee.findByIdAndDelete(req.params.id);
        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }
        res.status(200).json({ message: 'Employee deleted successfully' });
    } catch (error) {
        next(error);
    }
});

//update employee
router.put('/:id', async (req, res,next) =>{
    try{

        
        const employee =await Employee.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if(!employee){
            return res.status(404).json({message: 'Employee not found'})
        }
        res.status(200).json(employee);
    } catch (error) {
        next(error);
    }
});

module.exports=router;