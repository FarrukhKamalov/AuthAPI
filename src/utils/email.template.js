module.exports = template = (OTP) => {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <title>Your Verification Code</title>
    <style>
        /* Reset styles for email clients */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            line-height: 1.6;
            color: #333333;
            background-color: #f8fafc;
        }
        
        .email-container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            padding: 0;
        }
        
        .header {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 40px 30px;
            text-align: center;
        }
        
        .logo {
            color: #ffffff;
            font-size: 28px;
            font-weight: 700;
            margin-bottom: 10px;
        }
        
        .header-subtitle {
            color: rgba(255, 255, 255, 0.9);
            font-size: 16px;
            font-weight: 400;
        }
        
        .content {
            padding: 50px 30px;
            text-align: center;
        }
        
        .greeting {
            font-size: 24px;
            font-weight: 600;
            color: #1a202c;
            margin-bottom: 20px;
        }
        
        .message {
            font-size: 16px;
            color: #4a5568;
            margin-bottom: 40px;
            line-height: 1.7;
        }
        
        .otp-container {
            background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
            border: 2px solid #e2e8f0;
            border-radius: 16px;
            padding: 30px;
            margin: 30px 0;
            display: inline-block;
        }
        
        .otp-label {
            font-size: 14px;
            color: #718096;
            font-weight: 500;
            margin-bottom: 10px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }
        
        .otp-code {
            font-size: 36px;
            font-weight: 700;
            color: #2d3748;
            letter-spacing: 8px;
            font-family: 'Courier New', Courier, monospace;
            background-color: #ffffff;
            padding: 15px 25px;
            border-radius: 8px;
            border: 1px solid #cbd5e0;
            display: inline-block;
            margin-top: 5px;
        }
        
        .expiry-notice {
            background-color: #fff5f5;
            border: 1px solid #fed7d7;
            border-radius: 8px;
            padding: 15px;
            margin: 30px 0;
            color: #c53030;
            font-size: 14px;
            font-weight: 500;
        }
        
        .instructions {
            background-color: #f0fff4;
            border: 1px solid #c6f6d5;
            border-radius: 8px;
            padding: 20px;
            margin: 30px 0;
            text-align: left;
        }
        
        .instructions h3 {
            color: #22543d;
            font-size: 16px;
            font-weight: 600;
            margin-bottom: 10px;
        }
        
        .instructions ul {
            color: #2f855a;
            font-size: 14px;
            padding-left: 20px;
        }
        
        .instructions li {
            margin-bottom: 5px;
        }
        
        .footer {
            background-color: #f7fafc;
            padding: 30px;
            text-align: center;
            border-top: 1px solid #e2e8f0;
        }
        
        .footer-text {
            font-size: 14px;
            color: #718096;
            margin-bottom: 15px;
        }
        
        .company-info {
            font-size: 12px;
            color: #a0aec0;
            line-height: 1.4;
        }
        
        .security-notice {
            background-color: #fffbf0;
            border: 1px solid #f6e05e;
            border-radius: 8px;
            padding: 15px;
            margin: 20px 0;
            color: #744210;
            font-size: 13px;
            text-align: left;
        }
        
        /* Responsive design */
        @media only screen and (max-width: 600px) {
            .email-container {
                width: 100% !important;
            }
            
            .header, .content, .footer {
                padding: 25px 20px !important;
            }
            
            .otp-code {
                font-size: 28px !important;
                letter-spacing: 4px !important;
                padding: 12px 20px !important;
            }
            
            .greeting {
                font-size: 20px !important;
            }
        }
    </style>
</head>
<body>
    <div class="email-container">
        <!-- Header -->
        <div class="header">
            <div class="logo">SecureApp</div>
            <div class="header-subtitle">Account Verification</div>
        </div>
        
        <!-- Content -->
        <div class="content">
            <h1 class="greeting">Verify Your Account</h1>
            
            <p class="message">
                We received a request to verify your account. Please use the verification code below to complete the process.
            </p>
            
            <!-- OTP Code Container -->
            <div class="otp-container">
                <div class="otp-label">Your Verification Code</div>
                <div class="otp-code">${OTP}</div>
            </div>
            
            <!-- Expiry Notice -->
            <div class="expiry-notice">
                ⏰ This code will expire in 10 minutes for security reasons.
            </div>
            
            <!-- Instructions -->
            <div class="instructions">
                <h3>How to use this code:</h3>
                <ul>
                    <li>Return to the verification page in your browser</li>
                    <li>Enter the 6-digit code exactly as shown above</li>
                    <li>Click "Verify" to complete the process</li>
                    <li>Do not share this code with anyone</li>
                </ul>
            </div>
            
            <!-- Security Notice -->
            <div class="security-notice">
                <strong>Security Notice:</strong> If you didn't request this verification code, please ignore this email and ensure your account is secure. Never share your verification codes with others.
            </div>
        </div>
        
        <!-- Footer -->
        <div class="footer">
            <p class="footer-text">
                If you're having trouble, contact our support team at 
                <a href="mailto:support@secureapp.com" style="color: #667eea; text-decoration: none;">support@secureapp.com</a>
            </p>
            
            <div class="company-info">
                <p>SecureApp Inc.</p>
                <p>123 Security Street, Tech City, TC 12345</p>
                <p>© 2025 SecureApp. All rights reserved.</p>
            </div>
        </div>
    </div>
</body>
</html>`
}