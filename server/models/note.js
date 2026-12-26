let mongoose = require('mongoose');
let Schema = mongoose.Schema;

let noteSchema = new Schema({
  "noteId": String,
  "noteTitle": String,
  "noteContent": String,
  "noteTime":String
});

module.exports = mongoose.model('Note',noteSchema);
