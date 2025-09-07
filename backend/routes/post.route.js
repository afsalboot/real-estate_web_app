const router = require('express').Router();
const { getPosts, getPost, addPost, updatePost, deletePost } = require('../controller/post.controller');
// const {verifyToken} = require('../middleware/verifyToken')
const multer = require('multer');


const storage = multer.diskStorage({

    filename: function (req, file, cb) {
      cb(null, file.originalname)
    }

  })

  const upload = multer({ storage: storage });

router.get("/allpost",getPosts);
router.get("/:postId",getPost);
router.post("/add", upload.array("images"), addPost);
router.put("/:postId",updatePost);
router.delete("/:PostId",deletePost);



module.exports = router;