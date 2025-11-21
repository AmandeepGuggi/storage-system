import express from "express";
import { writeFile } from "fs/promises";
import checkAuth from "../auth.js";
import e from "express";
import { client } from "../db.js";

const router = express.Router();

router.post('/register', async (req, res, next) => {
  const {name, email, password} = req.body
  const db = req.db;

  // const foundUser = usersData.find((user) => user.email === email)
  const foundUser = await db.collection('users').findOne({email})
  if(foundUser) {
    return res.status(409).json({
      error: "User already exists",
      message: "A user with this email address already exists. Please try logging in or use a different email."
    })
  }
  const session = client.startSession();

  // Start transaction properly
session.startTransaction();

  try {
      const userRootDir = await db.collection('directories').insertOne({
    name: `root-${email}`,
    parentDirId: null,
  }, {session})
  const userRootDirId = userRootDir.insertedId;

  const createdUser = await db.collection('users').insertOne({
    name,
    email,
    password,
    rootDirId: userRootDirId
  }, {session})

 const userId = createdUser.insertedId;

 db.collection('directories').updateOne({
    _id: userRootDirId
  }, {
    $set: {
      userId
    }
 }, {session})
    res.status(201).json({message: "User Registered"})
      await session.commitTransaction();
  } catch(err) {
    if(err.code === 121) {
      console.log("err is", err.errorResponse.errInfo.details);
      await session.abortTransaction();
      return res.status(400).json({error: "Validation Error", message: err.errmsg})
    } else{
      next(err)
    }
  }finally{
    await session.endSession();
  }

})


router.post('/login', async (req, res, next) => {
  const db = req.db;
  const {email, password} = req.body
  const user = await db.collection('users').findOne({email, password})
  if(!user) {
    return res.status(404).json({error: 'Invalid Credentials'})
  }
  res.cookie('uid', user._id.toString(), {
    httpOnly: true,
    maxAge: 60 * 1000 * 60 * 24 * 7
  })
  res.json({message: 'logged in'})
})

router.get('/', checkAuth, (req, res) => {
  res.status(200).json({
    name: req.user.name,
    email: req.user.email,
  })
})

router.post('/logout', (req, res) => {
  res.clearCookie('uid')
  res.status(204).end()
})

export default router;
