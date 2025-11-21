import express from "express";
import { rm, writeFile } from "fs/promises";
import filesData from '../filesDB.json' with {type: "json"}
import { ObjectId } from "mongodb";


const router = express.Router();




// Read
router.get("/:id?" , async (req, res) => {
  const db = req.db
  const user = req.user;
  const _id = req.params.id ? new ObjectId(String(req.params.id)) : user.rootDirId;

  const directoryData = await db.collection('directories').findOne({ _id });  
  if (!directoryData) {
    return res.status(404).json({ error: "Directory not found or you do not have access to it!" });
  }

  const files = await db.collection('files').find({parentDirId: _id }, {projection: {name: 1}}).toArray()
  const directories = await db.collection('directories').find({ parentDirId: _id }).toArray();

  return res.status(200).json({ ...directoryData, files: files.map((file) => ({...file, id: file._id})), directories: directories.map((dir) => ({...dir, id: dir._id}) ) })
});


router.post("/:parentDirId?", async (req, res, next) => {
  const db = req.db;
  const user = req.user
  let parentDirId = req.params.parentDirId || user.rootDirId;
  parentDirId = new ObjectId(String(parentDirId));
  const dirname = req.headers.dirname || 'New Folder'
  const parentDirData = await db.collection('directories').findOne({ _id: parentDirId});
  if (!parentDirData) {
    return res.status(404).json({ message: "Parent Directory not found!" });
  }
  
  try {
    const savedDir = await db.collection('directories').insertOne({
   name: dirname,
    parentDirId,
    userId: user._id,
  })
    return res.status(200).json({ message: "Directory Created!" })
  } catch (err) {
    next(err)
  }
});

router.patch('/:id', async (req, res, next) => {
  const db = req.db
  const user = req.user;
  const { id } = req.params;
  const { newDirName } = req.body;

  try {
    await db.collection('directories').updateOne({
    _id: new ObjectId(String(id)), userId: user._id
  }, {$set: { name: newDirName }})
    res.status(200).json({ message: "Directory Renamed!" });
  } catch (err) {
      if(err.code === 121) {
      return res.status(400).json({error: "directory validation Error", message: err.errmsg})
    } else{
      next(err)
    }
  }
});


router.delete("/:id", async (req, res, next) => {
  const user = req.user;
  const _id = new ObjectId(String(req.params.id));
  const db = req.db;

  async function getAllSubfolderIds(dirId) {
  const dirCollection = db.collection('directories')
  const subfolders = await dirCollection.find({ parentDirId: dirId}).toArray();
  let ids = [dirId];

  for (const sub of subfolders) {
    const subIds = await getAllSubfolderIds(sub._id);
    ids = ids.concat(subIds);
  }
  return ids;
}

 async function deleteFolderRecursively(folderId) {
  const Folder = db.collection('directories')
  const File = req.db.collection('files')
  const allIds = await getAllSubfolderIds(folderId);
  await Folder.deleteMany({ _id: { $in: allIds } });
  const fileData = await File.find({ parentDirId: { $in: allIds }}, { projection: {_id: 1, extension: 1}}).toArray();
  for (const f of fileData){
    await rm(`./storage/${f._id.toString()}${f.extension}`)
  }
  await File.deleteMany({ parentDirId: { $in: allIds } });
}

  try {
    deleteFolderRecursively(_id)
    res.status(200).json({msg: "folder deleted"})
  } catch (err) {
    next(err);
  }
});


export default router;
