// pages/api/blogs/[id].js
import dbconnect from "../../../lib/dbconnect";
import Blogs from "../../../models/blog";

export default async function handler(req, res) {
  const { method, query } = req;

  await dbconnect();

  switch (method) {
    case 'PUT':
      try {
        const blog = await Blogs.findByIdAndUpdate(
          query.id,
          req.body,
          {
            new: true,
            runValidators: true,
          }
        );

        if (!blog) {
          return res.status(404).json({ success: false, message: "Blog not found" });
        }

        res.status(200).json({ success: true, data: blog });
      } catch (error) {
        console.error("PUT error:", error);
        res.status(500).json({ success: false, message: "Server error" });
      }
      break;

    case 'DELETE':
      try {
        const blog = await Blogs.findByIdAndDelete(query.id);

        if (!blog) {
          return res.status(404).json({ success: false, message: "Blog not found" });
        }

        res.status(200).json({ success: true, message: "Blog deleted successfully" });
      } catch (error) {
        console.error("DELETE error:", error);
        res.status(500).json({ success: false, message: "Server error" });
      }
      break;

    default:
      res.setHeader('Allow', ['PUT', 'DELETE']);
      res.status(405).end(`Method ${method} Not Allowed`);
  }
}
