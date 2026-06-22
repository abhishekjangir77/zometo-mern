const mongoose = require("mongoose");

function connectDb() {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
    })
    .catch((err) => {
    });
}

module.exports = connectDb