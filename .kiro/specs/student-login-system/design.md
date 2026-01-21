# Student Login System Design

## Architecture Overview

The student login system will be implemented as an enhancement to the existing authentication flow, adding password setup during bio-data completion and enabling future logins.

## Component Design

### 1. Enhanced Bio-Data Form
**File:** `src/pages/BioDataPage.jsx`

**Changes:**
- Add password and confirmPassword fields
- Add password strength indicator component
- Add real-time validation
- Update form submission to include password

**New Components:**
- `PasswordStrengthIndicator.jsx` - Visual password strength meter
- `PasswordField.jsx` - Reusable password input with toggle visibility

### 2. Updated Login Page
**File:** `src/pages/Login.jsx`

**Enhancements:**
- Support login with email OR student ID
- Add "Forgot Password" link
- Improve error handling with modal system
- Add loading states and better UX

### 3. Password Reset Flow
**New Files:**
- `src/pages/ForgotPassword.jsx` - Password reset request form
- `src/pages/ResetPassword.jsx` - New password setup form

### 4. Email System
**New Files:**
- `backend/services/emailService.js` - Email sending functionality
- `backend/templates/welcomeEmail.html` - Welcome email template
- `backend/templates/resetEmail.html` - Password reset email template

## Database Schema Changes

### User Model Updates
```javascript
// Add to existing User schema
{
  // ... existing fields
  
  // Password reset functionality
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  
  // Login tracking
  lastLogin: Date,
  loginAttempts: { type: Number, default: 0 },
  lockUntil: Date,
  
  // Email verification (future enhancement)
  emailVerified: { type: Boolean, default: false },
  emailVerificationToken: String
}
```

### Virtual Fields
```javascript
// Check if account is locked
userSchema.virtual('isLocked').get(function() {
  return !!(this.lockUntil && this.lockUntil > Date.now())
})
```

## API Endpoints

### Authentication Routes
**File:** `backend/routes/auth.js`

```javascript
// Enhanced login endpoint
POST /api/auth/login
Body: { identifier, password } // identifier can be email or studentId
Response: { token, user } | { error }

// Password reset request
POST /api/auth/forgot-password
Body: { email }
Response: { message } | { error }

// Password reset confirmation
POST /api/auth/reset-password/:token
Body: { password, confirmPassword }
Response: { message } | { error }

// Verify reset token
GET /api/auth/verify-reset/:token
Response: { valid: boolean, email } | { error }
```

### Enhanced Bio-Data Endpoint
**File:** `backend/routes/students.js`

```javascript
// Updated bio-data endpoint
POST /api/students/bio-data
Body: { 
  userId, 
  // ... existing bio-data fields
  password,
  confirmPassword 
}
Response: { token, user, message } | { error }
```

## Security Implementation

### Password Validation
```javascript
// Password requirements
const passwordSchema = {
  minLength: 8,
  requireUppercase: true,
  requireLowercase: true,
  requireNumbers: true,
  requireSpecialChars: false, // Optional for better UX
  maxLength: 128
}
```

### Rate Limiting
```javascript
// Login attempt limits
const loginLimits = {
  maxAttempts: 5,
  lockoutDuration: 15 * 60 * 1000, // 15 minutes
  resetTime: 60 * 60 * 1000 // 1 hour
}
```

### JWT Configuration
```javascript
// Token settings
const jwtConfig = {
  expiresIn: '7d', // 7 days for student sessions
  issuer: 'arewa-trading-academy',
  audience: 'students'
}
```

## Email Templates

### Welcome Email
**Template:** `backend/templates/welcomeEmail.html`

**Content:**
- AREWA branding and logo
- Welcome message with student name
- Student ID and login instructions
- Links to student portal and support
- Contact information

### Password Reset Email
**Template:** `backend/templates/resetEmail.html`

**Content:**
- Security-focused messaging
- Reset link with expiration notice
- Instructions for completing reset
- Contact support if not requested

## Frontend Components

### Password Strength Indicator
```jsx
// Component shows visual strength meter
<PasswordStrengthIndicator 
  password={password}
  requirements={passwordRequirements}
  showRequirements={true}
/>
```

### Enhanced Login Form
```jsx
// Support for email or student ID
<LoginForm 
  onSubmit={handleLogin}
  allowStudentId={true}
  showForgotPassword={true}
/>
```

## Error Handling

### Login Errors
- Invalid credentials
- Account locked
- Account not found
- Server errors

### Password Reset Errors
- Email not found
- Token expired
- Token invalid
- Password validation failed

### Bio-Data Errors
- Password mismatch
- Weak password
- User not found
- Database errors

## Testing Strategy

### Unit Tests
- Password validation functions
- Email service functionality
- Authentication middleware
- Password hashing/comparison

### Integration Tests
- Complete login flow
- Password reset flow
- Bio-data completion with password
- Email sending and delivery

### End-to-End Tests
- Student registration to login journey
- Password reset user journey
- Login with both email and student ID
- Error scenarios and recovery

## Performance Considerations

### Database Indexing
```javascript
// Add indexes for login performance
userSchema.index({ email: 1 })
userSchema.index({ studentId: 1 })
userSchema.index({ resetPasswordToken: 1 })
```

### Caching Strategy
- Cache user sessions in Redis (future enhancement)
- Rate limiting data in memory/Redis
- Email template caching

### Email Delivery
- Queue email sending for better performance
- Retry mechanism for failed emails
- Email delivery status tracking

## Deployment Considerations

### Environment Variables
```bash
# Email configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=noreply@arewatrading.com
SMTP_PASS=app_password
FROM_EMAIL=noreply@arewatrading.com

# Security
JWT_SECRET=secure_random_string
RESET_TOKEN_SECRET=another_secure_string
FRONTEND_URL=https://arewatrading.com
```

### Production Checklist
- [ ] SMTP service configured and tested
- [ ] Email templates reviewed and approved
- [ ] Rate limiting configured
- [ ] Password policies documented
- [ ] Error monitoring setup
- [ ] Backup and recovery procedures
- [ ] Security audit completed

## Future Enhancements

### Phase 2 Features
- Two-factor authentication
- Social login options
- Advanced password policies
- Login analytics dashboard
- Bulk student management

### Phase 3 Features
- Single sign-on (SSO)
- Mobile app integration
- Biometric authentication
- Advanced security monitoring