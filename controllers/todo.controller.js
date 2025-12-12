const Todo = require('../models/todo'); // import todo schema

// add todo API
exports.addTodo = async (req, res) => {
    try {
        // creating an object for todo schema
        const newTodo = new Todo({
            title: req.body.title,
            description: req.body.description
        })

        // mongodb save
        await newTodo.save();
        // response positive
        return res.status(200).json({
            message: "Todo added successfully"
        })
    } catch(error) {
        // error
        console.log(error);
        // response negative
        return res.status(400).json({
            message: "Something went wrong"
        })
    }
}

exports.getAllTodos = async(req, res) => {
    try {
        const docs = await Todo.find();
        return res.status(200).json(docs);
    } catch(error) {
        // error
        console.log(error);
        // response negative
        return res.status(400).json({
            message: "Something went wrong"
        })
    }
}

exports.getTodo = async(req, res) => {
    try {
        const id = req.params.id;
        const doc = await Todo.find({_id: id});
        return res.status(200).json(doc);
    }  catch(error) {
        // error
        console.log(error);
        // response negative
        return res.status(400).json({
            message: "Something went wrong"
        })
    }
}

exports.updateTodo = async (req, res) => {
    try {
        const id = req.params.id;
        const {title, description} = req.body;
        await Todo.updateOne({_id: id}, {$set: {title, description}});
        return res.status(200).json({
            message: "Todo updated successfully"
        })

    } catch(error) {
        // error
        console.log(error);
        // response negative
        return res.status(400).json({
            message: "Something went wrong"
        })
    }
}

exports.deleteTodo = async (req, res) => {
    try {
        const id = req.params.id;
        await Todo.deleteOne({_id: id});
        return res.status(200).json({
            message: "Todo deleted successfully"
        })

    } catch(error) {
        // error
        console.log(error);
        // response negative
        return res.status(400).json({
            message: "Something went wrong"
        })
    }
}

/**
 * 1) request header params: id
 * 2) request body: json
 */