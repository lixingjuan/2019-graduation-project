let mongoose = require('mongoose');
let Schema = mongoose.Schema;

let syllabusSchema = new Schema({
  "syllabusId": String,
  "syllabusTitle" : String,
  "syllabusBase" : String,
});

module.exports = mongoose.model('Syllabus',syllabusSchema,'syllabuss');
