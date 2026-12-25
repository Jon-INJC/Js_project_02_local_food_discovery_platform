const { MongoClient } = require('mongodb');
const uri = 'mongodb://localhost:27017/Aura';

let dbConnection;

module.exports = {
    connectToDb: (cd) => {
        MongoClient.connect(uri).then((client) => { 
            dbConnection = client.db();
            return cd();
        }).catch ((err) => {
            console.error('Failed to connect to the database', err);
            return cd(err);
        })
    },
    getDb: () => dbConnection
}