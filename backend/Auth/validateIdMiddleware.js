import { ObjectId } from "mongodb";

export default function validateIdMiddleware (req, res, next, id){
    if(!ObjectId.isValid(id)){
        return res.status.json({error: "invalid id"})
    }
    next()
}