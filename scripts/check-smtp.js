const { loadEnvConfig } = require('@next/env');
const nodemailer = require('nodemailer');
loadEnvConfig(process.cwd());
const required = ['SMTP_HOST', 'SMTP_PORT', 'SMTP_USER', 'SMTP_PASS', 'MAIL_TO'];
const missing = required.filter(key => !process.env[key]);
if (missing.length) {
  console.error('Missing environment variables: ' + missing.join(', '));
  process.exit(1);
}
const transport = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: false,
  requireTLS: true,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  connectionTimeout: 10000,
  greetingTimeout: 10000,
  socketTimeout: 15000,
});
transport.verify()
  .then(() => console.log('SMTP connection, STARTTLS and authentication OK. No email sent.'))
  .catch(error => {
    console.error(`SMTP check failed: ${error.code || 'UNKNOWN'}; command: ${error.command || 'unknown'}; response: ${error.responseCode || 'none'}`);
    process.exitCode = 1;
  })
  .finally(() => transport.close());
