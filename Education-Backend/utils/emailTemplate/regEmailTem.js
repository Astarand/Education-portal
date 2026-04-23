const { frontendUrl } = require("../../config/app");
exports.welcomeEmailTemplate = (name, verifyLink) => {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <title>Welcome</title>
  </head>
  <body style="margin:0; padding:0; font-family: Arial, sans-serif; background:#f4f6f8;">
    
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
                <h2 style="margin-top:0;">Welcome, ${name} 👋</h2>
                
                <p>
                  Thank you for registering with <strong>MEPSC LMS</strong>.
                  We’re excited to have you onboard!
                </p>

                <p>
                  You can now explore courses, take exams, and earn certificates.
                </p>

                <div style="text-align:center;margin:30px 0;">
                  <a href="${verifyLink}" 
                    style="background:#27ae60;color:#fff;padding:12px 25px;text-decoration:none;border-radius:5px;">
                    Verify Email
                  </a>
                </div>

                <!-- BUTTON -->
                <!--<div style="text-align:center; margin:30px 0;">
                  <a href="${frontendUrl}/login" 
                     style="background:#27ae60; color:#fff; padding:12px 25px; text-decoration:none; border-radius:5px; font-size:16px;">
                     Login to Dashboard
                  </a>
                </div>-->

                <p>
                  If you have any questions, feel free to contact our support team.
                </p>

                <p>Best Regards,<br><strong>MEPSC Team</strong></p>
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