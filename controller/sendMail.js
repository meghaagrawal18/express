const nodemailer = require("nodemailer");
const path = require("path");
const ejs = require("ejs");

const sendMail = async (req, res) => {
  // create a test account (for development only, not needed if using real creds)
  let testAccount = await nodemailer.createTestAccount();

  const transporter = nodemailer.createTransport({
    service: "gmail", // Use 'gmail' or your email service
    port: 587,
    auth: {
      user: "megha.agrawal522@gmail.com",
      pass: "avkkzblcqlajklyi",
    },
  });
   const templatePath = path.join(__dirname, "../emails/welcome.ejs");
    const htmlContent = await ejs.renderFile(templatePath, {
      name: "Megha",
      email: "megha.is22@bmsce.ac.in",
    });

  let info = await transporter.sendMail({
    from: '"megha" <megha.agrawal522@gmail.com>',
    to: "megha.is22@bmsce.ac.in",
    subject: "Hello ✔",
     html: htmlContent, // HTML body
  });

  res.send("Email has been sent!");
  
};

module.exports = sendMail;
