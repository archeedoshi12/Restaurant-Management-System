const mongoose = require("mongoose");

const connectdb = async () => {
    return await mongoose.connect(process.env.DATABASEURL).then(() => {
        console.log("connected!!");
    }).catch((e) => {
        console.log(e);
    });
}
module.exports = { connectdb }   