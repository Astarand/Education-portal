const { frontendUrl } = require("../../config/app");

exports.resetPasswordTemplate = (name, token) => {
  const resetLink = `${frontendUrl}/reset/${token}`;

  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <title>Reset Password</title>
  </head>
  <body style="margin:0; padding:0; font-family:Arial, sans-serif; background:#f4f6f8;">
    
    <table width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center">

          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; margin-top:20px; border-radius:8px; overflow:hidden;">
            
            <!-- HEADER -->
            <tr>
              <td style="background:#2c3e50; padding:20px; text-align:center; color:#fff;">
                <h1 style="margin:0;">MEPSC LMS</h1>
              </td>
            </tr>

            <!-- BODY -->
            <tr>
              <td style="padding:30px; color:#333;">
                
                <h2 style="margin-top:0;">Hello ${name || "User"} 👋</h2>

                <p>
                  We received a request to reset your password.
                </p>

                <p>
                  Click the button below to set a new password:
                </p>

                <!-- BUTTON -->
                <div style="text-align:center; margin:30px 0;">
                  <a href="${resetLink}" 
                     style="background:#e74c3c; color:#fff; padding:12px 25px; text-decoration:none; border-radius:5px; font-size:16px;">
                     Reset Password
                  </a>
                </div>

                <p>
                  This link will expire in <strong>15 minutes</strong>.
                </p>

                <p>
                  If you didn’t request this, please ignore this email.
                </p>

                <p>
                  Regards,<br>
                  <strong>MEPSC Team</strong>
                </p>

              </td>
            </tr>

            <!-- FOOTER -->
            <tr>
              <td style="background:#ecf0f1; padding:15px; text-align:center; font-size:12px; color:#777;">
                © ${new Date().getFullYear()} MEPSC LMS. All rights reserved.
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>
  </html>
  `;
};