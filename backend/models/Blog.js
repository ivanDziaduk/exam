import { Schema, model } from "mongoose"


const Blog = new Schema({
    title: {
        type: String,
        require: true,
    },
    description: {
        type: String,
        require: true,
    }
});

export default model('Blog', Blog);