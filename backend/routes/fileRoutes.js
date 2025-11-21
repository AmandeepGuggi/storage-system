import express from "express";
import { createWriteStream } from "fs";
import { rm } from "fs/promises";
import path from "path";
import { ObjectId } from "mongodb";
const router = express.Router();

// ================================
// CREATE
// ================================
router.post("/:parentDirId?", async(req, res, next) => {
  const db = req.db;
  const user = req.user
  const fileCollection = db.collection('files');
  const dirCollection = db.collection('directories');
  let _id = req.params.parentDirId ? new ObjectId(String(req.params.parentDirId)) : req.user.rootDirId;
  const parentDirData = await dirCollection.findOne({ _id });


  if(!parentDirData){
    return res.status(404).json({error: "Parent directory does not exists"})
  }
  
 
 const filename = req.headers.filename || "untitled";
   const extension = path.extname(filename);

    try {
      const insertedFile = await fileCollection.insertOne({
      extension,
      name: filename,
      parentDirId:  parentDirData._id,
      userId: user._id
    })
    const fullFileName = `${insertedFile.insertedId.toString()}${extension}`;
    const writeStream = createWriteStream(`./storage/${fullFileName}`);
    req.pipe(writeStream);

      req.on("end", async () => {
        return res.status(201).json({ message: "File Uploaded" });
      })

      req.on("error", async () => {
        fileCollection.deleteOne({_id: insertedFile.insertedId })
        return res.status(404).json({ message: "could not upload file" });
      })

    } catch (err) {
      next(err);
    }

  });


// ================================
// READ
// ================================
router.get("/:id", async(req, res) => {
  const db = req.db
  const { id } = req.params;
  const fileData = await db.collection('files').findOne({_id: new ObjectId(String(id)) , userId: req.user._id})
  // Check if file exists
  if (!fileData) {
    return res.status(404).json({ error: "Your not found!" });
  }

  // If "download" is requested, set the appropriate headers
  if (req.query.action === "download") {
    res.set("Content-Disposition", `attachment; filename=${fileData.name}`);
  }

  // Send file
  return res.sendFile(`${process.cwd()}/storage/${id}${fileData.extension}`, (err) => {
    if (!res.headersSent && err) {
      return res.status(404).json({ error: "File not f!" });
    }
  });
});

// ================================
// UPDATE
// ================================
router.patch("/:id", async (req, res, next) => {
  const db = req.db
  const { id } = req.params;
  const fileData = await db.collection('files').findOne({_id: new ObjectId(String(id)) , userId: req.user._id})

  // Check if file exists
  if (!fileData) {
    return res.status(404).json({ error: "File not found!" });
  }

  // Perform rename
  try {
    // await writeFile("./filesDB.json", JSON.stringify(filesData));
    await db.collection('files').updateOne({_id: fileData._id , userId: req.user._id}, {$set: {name: req.body.newFilename}})
    return res.status(200).json({ message: "Renamed" });
  } catch (err) {
    err.status = 500;
    next(err);
  }
});

// ================================
// DELETE
// ================================
router.delete("/:id", async (req, res, next) => {
  const db = req.db
  const { id } = req.params;
  const fileData = await db.collection('files').findOne({_id: new ObjectId(String(id)) , userId: req.user._id});

  // Check if file exists
  if (!fileData) {
    return res.status(404).json({ error: "File not found!" });
  }

  try {
    // Remove file from /storage
    await rm(`./storage/${id}${fileData.extension}`, { recursive: true });
    await db.collection('files').deleteOne({_id: fileData._id})
    return res.status(200).json({ message: "File Deleted Successfully" });
  } catch (err) {
    next(err);
  }
});

export default router;
