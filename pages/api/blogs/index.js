import dbConnect from "../../../lib/dbconnct"
import Blogs from "../../../models/blog"

export default async function handler(req,res) {
    const {method} = req
    await dbconnct()

    switch (method) {
        case 'GET':
            try {
                const blogs = await Blogs.find({})
                console.log(blogs)
                res.status(200).json({success :true , data : blogs})

            } catch (error) {
                res.status(400).json({success : false })
            }
            break
        case 'POST'
               try {
                 const blogs = await Blogs.create(req.body)
                 res.status(201).json({success:true ,data : blogs})
               } catch (error) {
                 res.status(401).json({success:false})
               }
            break;
        case 'PUT'
             try {
                const 
             } catch (error) {
                res.status(500).json({success:false})
             }    
    
        default:
            break;
    }
}