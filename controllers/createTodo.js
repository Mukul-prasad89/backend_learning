const todo = require('../models/Todo.js');

// route handler

exports.createTodo = async (req,res) =>{
     try{
        const {title,description} = req.body;   
        const response = await todo.create({title,description}); 
        res.status(200).json({
            succes:true,
            data:response,
            message:"todo created successfully"
        })
     }
     catch(err){
        console.log("error in creating the todo",err);
        res.status(500).json({
            success:false,
            message:"error in creating the todo"
        })
     }
}

