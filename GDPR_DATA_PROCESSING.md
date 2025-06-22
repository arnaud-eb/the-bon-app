# GDPR Data Processing Register - The Bond

## Data Controller
- **Name**: The Bond
- **Email**: info@thebond.lu
- **Location**: Luxembourg

## Data Processing Activities

### 1. Membership Applications
- **Data**: Name, email, date of birth, profile information (background, interests, preferences, social needs), privacy policy consent, marketing consent
- **Purpose**: Process membership applications and match members
- **Legal Basis**: Contractual necessity (application data), Consent (marketing)
- **Retention**: 2 years after last activity
- **Recipients**: Internal team only

### 2. Event Registrations
- **Data**: Name, email, event preferences
- **Purpose**: Event management and communication
- **Legal Basis**: Contractual necessity
- **Retention**: 2 years after event
- **Recipients**: Internal team, event organizers

### 3. Website Analytics
- **Data**: IP address, browser info, pages visited
- **Purpose**: Website improvement and user experience
- **Legal Basis**: Legitimate interest
- **Retention**: 26 months
- **Recipients**: Vercel Analytics (EU-based)

### 4. Communication
- **Data**: Email, name, preferences
- **Purpose**: Event updates and community communication
- **Legal Basis**: Consent
- **Retention**: Until consent withdrawal
- **Recipients**: Internal team

## Data Storage
- **Primary**: Firebase Firestore (europe-west1, Belgium)
- **Backup**: Firebase automatic backups
- **Security**: Firebase security rules + authentication

## Data Subject Rights Procedures
1. **Access Request**: Email info@thebond.lu with "GDPR Request - Access"
2. **Deletion Request**: Email info@thebond.lu with "GDPR Request - Deletion"
3. **Correction Request**: Email info@thebond.lu with "GDPR Request - Correction"
4. **Response Time**: 30 days maximum

## Data Retention and Deletion
- **Current Process**: Manual deletion upon request
- **Future Enhancement**: Automated deletion after retention periods (planned)
- **Backup**: Firebase automatic backups (follows same retention schedule)

## Third-Party Services
- **Firebase**: Data storage (EU-based)
- **Vercel**: Hosting and analytics (EU-based)
- **Email Service**: TBD (ensure EU-based)

## Security Measures
- Firebase authentication
- HTTPS encryption
- Regular security updates
- Access controls

## Last Updated
- Date: [Current Date]
- Next Review: [6 months from now] 