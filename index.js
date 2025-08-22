const express = require("express");
//const multer = require("multer");
const path = require("path");
const nodemailer = require("nodemailer");

const app = express();
const PORT = 3000;
//const upload = multer({ dest: 'uploads/' });
const sendmail = require("./controller/sendMail");
app.get("/sendmail", sendmail);
// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
