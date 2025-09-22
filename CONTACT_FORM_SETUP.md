# Contact Form Setup Guide - Ubuntu Server

This document explains how to set up the contact form with MongoDB and email functionality on Ubuntu server, matching your existing PHP implementation.

## Prerequisites

1. **MongoDB Database**: You need either:
   - Local MongoDB installation, or
   - MongoDB Atlas cloud database

2. **Ubuntu Server Email Setup**: Your server should have mail service configured (Postfix/Sendmail)
   - This matches your existing PHP setup that uses `localhost:25`

## Environment Variables Setup

Update the `.env.local` file with your actual values:

```env
# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/delightecofarms
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/database

# Email Configuration (Ubuntu Server - matching your PHP setup)
EMAIL_METHOD=postfix
EMAIL_HOST=localhost
EMAIL_PORT=25
EMAIL_SECURE=false
EMAIL_FROM=sales@delightecofarms.com
EMAIL_TO=sales@delightecofarms.com

# Application Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Ubuntu Server Email Setup

Your current PHP implementation uses:
- **Host**: localhost
- **Port**: 25
- **Authentication**: None (local SMTP)
- **From**: sales@delightecofarms.com

The Node.js implementation now matches this exactly.

## MongoDB Setup

### Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/delightecofarms`

### MongoDB Atlas (Cloud)
1. Create account at mongodb.com
2. Create a cluster
3. Create a database user
4. Get connection string from "Connect" → "Connect your application"
5. Replace `<password>` with your database user password

## Features (Matching Your PHP Implementation)

- **Form Validation**: Client-side and server-side validation (same patterns as PHP)
- **MongoDB Storage**: All form submissions are saved to database (enhanced from PHP file logging)
- **Email Notifications**:
  - Admin notification with exact same HTML template as your PHP
  - Uses same email addresses and format
  - IST timezone formatting (Asia/Kolkata)
- **Logging**: Creates `lead_logs.txt` file with same format as your PHP
- **Error Handling**: Same response format as your PHP implementation
- **Security**: Input sanitization and validation

## Database Schema

The contact form creates a `contacts` collection with the following structure:

```javascript
{
  _id: ObjectId,
  fullName: String,
  email: String,
  mobileNumber: String,
  project: String (optional),
  message: String,
  submittedAt: Date,
  ipAddress: String,
  userAgent: String
}
```

## Testing

1. Start the development server: `npm run dev`
2. Navigate to `/contact`
3. Fill out and submit the form
4. Check:
   - Form submission success message
   - MongoDB database for saved record
   - Email inbox for notifications

## PHP vs Node.js Implementation Comparison

| Feature | Your PHP | New Node.js API |
|---------|----------|-----------------|
| **Email Method** | PHPMailer with localhost:25 | Nodemailer with localhost:25 |
| **Email Template** | HTML with exact styling | ✅ Same HTML template |
| **Timezone** | Asia/Kolkata (IST) | ✅ Asia/Kolkata (IST) |
| **Email From/To** | sales@delightecofarms.com | ✅ sales@delightecofarms.com |
| **Logging** | lead_logs.txt file | ✅ Same lead_logs.txt format |
| **Response Format** | JSON with success/message | ✅ Same JSON format |
| **Validation** | PHP regex patterns | ✅ Same validation patterns |
| **Data Storage** | File logging only | ✅ MongoDB + File logging |

## Troubleshooting

- **MongoDB Connection**: Check connection string and network access
- **Email Issues**: Ensure your Ubuntu server's mail service (Postfix/Sendmail) is running
- **Form Errors**: Check browser console and server logs
- **Mail Service**: Test with `echo "Test" | mail -s "Test Subject" sales@delightecofarms.com`
