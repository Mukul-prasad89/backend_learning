const todo = require("../models/Todo.js");

exports.getAllTodos = async (req,res) =>{
    try{
        const todos = await todo.find({});
        res.status(200).json({
            success:true,
            data:todos,
            message:"todos fetched successfully"
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to fetch todos",
            error: error.message
        });
    }
}
