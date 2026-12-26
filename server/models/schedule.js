let mongoose = require('mongoose');
let Schema = mongoose.Schema;

let scheduleSchema = new Schema({
  "scheduleTime" : String,
  "scheduleTitle" : String,
  "scheduleContent" : String,
  "scheduleId" : Number
});

module.exports = mongoose.model('Schedule',scheduleSchema);
