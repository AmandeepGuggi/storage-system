import { connectDB, client } from "../db.js";

try{
    const db = await connectDB()
await db.command({
    collMod: 'users',
    validator:
    {
        $jsonSchema: {
            required: [
                '_id',
                'name',
                'email',
                'password',
                'rootDirId'
            ],
            properties: {
                _id: {
                    bsonType: 'objectId'
                },
                name: {
                    bsonType: 'string',
                    description: 'must be a string and is required'
                },
                password: {
                    bsonType: 'string'
                },
                email: {
                    bsonType: 'string',
                    pattern: '^\\S+@\\S+\\.\\S+$',
                    description: 'must be a valid email address'
                },
                rootDirId: {
                    bsonType: [
                        'objectId',
                        'null'
                    ]
                }
            },
            additionalProperties: false
        }

    },
    validationLevel: 'strict',
    validationAction: 'error'
})
await db.command({
    collMod: 'directories',
    validator:
    {
        $jsonSchema: {
            required: [
                '_id',
                'name',
                'parentDirId'
            ],
            properties: {
                _id: {
                    bsonType: 'objectId'
                },
                name: {
                    bsonType: 'string'
                },
                userId: {
                    bsonType: 'objectId'
                },
                parentDirId: {
                    bsonType: [
                        'objectId',
                        'null'
                    ]
                }
            },
            additionalProperties: false
        }

    },
    validationLevel: 'strict',
    validationAction: 'error'
})
await db.command({
    collMod: 'files',
    validator:
    {
        $jsonSchema: {
            required: [
                '_id',
                'extension',
                'name',
                'parentDirId',
                'userId',
            ],
            properties: {
                _id: {
                    bsonType: 'objectId'
                },
                name: {
                    bsonType: 'string'
                },
                extension: {
                    bsonType: 'string'
                },
                parentDirId: {
                    bsonType: [
                        'objectId',
                        'null'
                    ]
                },
                userId: {
                    bsonType: 'objectId'
                },
            },
            additionalProperties: false
        }

    },
    validationLevel: 'strict',
    validationAction: 'error'
})
} catch(err){
    console.error("❌ Failed to set up schema validation:", err);
}finally {
    await client.close();
    console.log("✅ Disconnected from MongoDB");
    process.exit(0);
}


 
