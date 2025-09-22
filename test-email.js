// Test script to verify email configuration works
// Run with: node test-email.js

const nodemailer = require('nodemailer');

// Create transporter (same as in your API)
const transporter = nodemailer.createTransport({
  host: 'localhost',
  port: 25,
  secure: false,
  ignoreTLS: true,
});

// Test email
const testEmail = {
  from: 'sales@delightecofarms.com',
  to: 'sales@delightecofarms.com',
  subject: 'Test Email from Node.js API',
  html: `
    <h2>Test Email</h2>
    <p>This is a test email to verify the Node.js email configuration works.</p>
    <p>If you receive this, your Ubuntu server email setup is working correctly!</p>
    <p>Sent at: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}</p>
  `,
};

// Send test email
async function testEmailSending() {
  try {
    console.log('Testing email configuration...');
    const info = await transporter.sendMail(testEmail);
    console.log('✅ Email sent successfully!');
    console.log('Message ID:', info.messageId);
    console.log('Response:', info.response);
  } catch (error) {
    console.error('❌ Email sending failed:');
    console.error(error.message);
    console.error('\nTroubleshooting tips:');
    console.error('1. Check if mail service is running: sudo systemctl status postfix');
    console.error('2. Test manual email: echo "Test" | mail -s "Test" sales@delightecofarms.com');
    console.error('3. Check mail logs: sudo tail -f /var/log/mail.log');
  }
}

testEmailSending();
