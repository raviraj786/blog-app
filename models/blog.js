import mongoose from "mongoose"

const BlogSchema = new mongoose.Schema({
    title : {
        type :String,
         required :[true , "please provide title"],
    } ,
     description : {
        type :String,
    }
   
}) 


export default mongoose.model('Blogs' ,  BlogSchema );