const express = require('express');
const cors = require('cors');
const fs = require('fs');
const Ajv = require('ajv');

const app = express();
const PORT = 3000;
const ajv = new Ajv();

app.use(express.json());
app.use(cors());

const timelineSchema = {
  "type": "object",
  "properties": {
    "yearOne": { "type": "string" },
    "yearTwo": { "type": "string" },
    "yearThree": { "type": "string" },
    "yearFour": { "type": "string" },
    "yearFive": { "type": "string" },
    "yearSix": { "type": "string" },
    "yearSeven": { "type": "string" },
    "yearEight": { "type": "string" },
    "headerOne": { "type": "string" },
    "headerTwo": { "type": "string" },
    "headerThree": { "type": "string" },
    "headerFour": { "type": "string" },
    "headerFive": { "type": "string" },
    "headerSix": { "type": "string" },
    "headerSeven": { "type": "string" },
    "headerEight": { "type": "string" },
    "paragraphOne": { "type": "string" },
    "paragraphTwo": { "type": "string" },
    "paragraphThree": { "type": "string" },
    "paragraphFour": { "type": "string" },
    "paragraphFive": { "type": "string" },
    "paragraphSix": { "type": "string" },
    "paragraphSeven": { "type": "string" },
    "paragraphEight": { "type": "string" }
  },
  "required": [
    "yearOne", "yearTwo", "yearThree", "yearFour", "yearFive", "yearSix", 
    "yearSeven", "yearEight", "headerOne", "headerTwo", "headerThree", 
    "headerFour", "headerFive", "headerSix", "headerSeven", "headerEight", 
    "paragraphOne", "paragraphTwo", "paragraphThree", "paragraphFour", 
    "paragraphFive", "paragraphSix", "paragraphSeven", "paragraphEight"
  ],
  "additionalProperties": false
};

const validateJSON = (data, schema) => {
  const validate = ajv.compile(schema);
  if (!validate(data)) {
    console.error("Validation Errors:", validate.errors);
    return false;
  }
  return true;
};

const getTimelineData = () => {
  const data = JSON.parse(fs.readFileSync('data.json', 'utf-8')).timeline;
  if (!validateJSON(data, timelineSchema)) {
    throw new Error("Invalid json data!");
  }
  return data;
};

app.get('/timeline', (req, res) => {
  const Data = getTimelineData();
  res.json(Data);
});

app.listen(PORT, () => {
  console.log(`API server running at http://localhost:${PORT}`);
});
