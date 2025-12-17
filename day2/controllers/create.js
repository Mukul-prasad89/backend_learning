const post = require("../models/post");
exports.createPost = async (req, res) => {
    try{
        const {title} = req.body;
        const newPost = await post.create({title});
        res.status(201).json({
            success:true,
            data:newPost,
            message:"Post created successfully"
        });
    }catch(err){
        res.status(500).json({
            success:false,
            message:"Failed to create post",
            error:err.message
        });
    }
}

exports.viewPost = async (req,res) =>{
    try{
        const posts = await post.find({});
        res.status(200).json({
            success:true,
            data:posts,
            message:"Posts fetched successfully"
        });
    }
    catch (err){
        res.status(500).jsoon({
            success:false,
            message:"Failed to fetch posts",
            error:err.message
        })
    }
}