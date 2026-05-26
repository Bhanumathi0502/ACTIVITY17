// const { MongoClient } = require("mongodb");

// const url = "mongodb://127.0.0.1:27017";
// const dbName = "carDB";

// async function run() {
//   const client = new MongoClient(url);

//   try {
//     await client.connect();
//     console.log("Connected to MongoDB");

//     const db = client.db(dbName);
//     console.log("Database ready");

//   } catch (err) {
//     console.log("Error:", err.message);
//   } finally {
//     await client.close();
//   }
// }

// run();


//insert2//
// const { MongoClient } = require('mongodb');

// const uri = 'mongodb://127.0.0.1:27017';
// const client = new MongoClient(uri);   // no options here

// connect();

// async function connect() {
//     try {
//         await client.connect();

//         const db = client.db('cars');
//         console.log(`Successfully connected to db ${db.databaseName}`);

//         const sportsCars = db.collection('SportsCars');

//         // INSERT
//         const result = await sportsCars.insertMany([
//             { company: 'Mercedes', series: 'Black Series', model: 'SLS AMG' },
//             { company: 'Audi', series: 'A series', model: 'A8' }
//         ]);

//         console.log("Inserted documents:", result.insertedIds); // ✔ new way

//         // DISPLAY
//         const data = await sportsCars.find().toArray();
//         console.table(data);

//     }
//     catch (err) {
//         console.error("Error:", err.message);
//     }
//     finally {
//         await client.close();
//     }
// }



//UPDATE3//
// const { MongoClient } = require('mongodb');

// const uri = 'mongodb://127.0.0.1:27017';
// const client = new MongoClient(uri);   // ✔ no options

// connect();

// async function connect() {
//     try {
//         await client.connect();
//         console.log("Connected");

//         const db = client.db('cars');
//         const sportsCars = db.collection('SportsCars');

//         // UPDATE
//         const result = await sportsCars.updateOne(
//             { company: "Mercedes" },   // ⚠ case sensitive
//             { $set: { status: "sold" } }
//         );

//         console.log("Documents modified:", result.modifiedCount);

//         // DISPLAY
//         const data = await sportsCars.find().toArray();
//         console.table(data);

//     }
//     catch (err) {
//         console.error("Error:", err.message);
//     }
//     finally {
//         await client.close();
//     }
// }



//DELETE//
const { MongoClient } = require('mongodb');

const uri = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(uri);   // ✔ correct

connect();

async function connect() {
    try {
        await client.connect();
        console.log("Connected to DB");

        const db = client.db('cars');
        const sportsCars = db.collection('SportsCars');

        // DELETE
        const result = await sportsCars.deleteOne({ series: "A series" });

        console.log("Deleted documents:", result.deletedCount);

        // DISPLAY
        const data = await sportsCars.find().toArray();
        console.table(data);

    }
    catch (err) {
        console.error("Error:", err.message);
    }
    finally {
        await client.close();
    }
}