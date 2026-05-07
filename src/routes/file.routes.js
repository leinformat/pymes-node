import express from "express";
import * as fileController from "../controllers/file.controller.js";
import multer from "multer";


export default function fileRoutes({ Storage }) {
  const router = express.Router({ mergeParams: true });
  
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 5 * 1024 * 1024, // 5MB max file size
    },
  });

  // GET /api/v1/files/folderName
  router.get("/:name", (req, res) => fileController.list(req, res, Storage));

  // POST /api/v1/files - upload a new file
  router.post("/", upload.array("files[]"), (req, res) => fileController.upload(req, res, Storage));


  return router;
}