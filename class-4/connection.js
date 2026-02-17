const mongoose = require('mongoose');

async function connectMongoDb(dbUrl) {
    return mongoose.connect(dbUrl)
    .then(()=>{
        console.log('Db Connected')
    }).catch((err)=>{
        console.error('Db Connection Error:', err)
    });
}

module.exports = {
    connectMongoDb
}