import './style.css';

// ==========================================
// DATA: Tier Configurations
// ==========================================

const TIERS = {
  1: {
    name: 'Sign-Up Only',
    kycType: 'No KYC — Mobile OTP Registration',
    badge: 'TIER 1',
    wallet: 'No Wallet',
    walletAmount: null,
    example: 'e.g. Incred Money, Stable Money',
    chips: ['Browse App', 'View Offers', 'Explore FD/RD'],
    chipIcons: ['🔍', '🎁', '📊'],
    hasDeviceBinding: false,
    complianceNote: null,
    limits: {
      maxBalance: 'N/A',
      monthlyLoad: 'N/A',
      monthlyDebit: 'N/A',
      annualCap: 'N/A',
      p2pTransfer: 'N/A',
      cashWithdrawal: 'N/A',
    },
    services: [
      { name: 'Browse App', icon: '🔍', status: 'active' },
      { name: 'View Offers', icon: '🎁', status: 'active' },
      { name: 'Explore FD', icon: '🏦', status: 'browse' },
      { name: 'Explore RD', icon: '📈', status: 'browse' },
      { name: 'Digi Gold', icon: '🪙', status: 'browse' },
      { name: 'Recharges', icon: '📱', status: 'locked' },
      { name: 'Bill Pay', icon: '🧾', status: 'locked' },
      { name: 'Scan & Pay', icon: '📷', status: 'locked' },
      { name: 'P2P Transfer', icon: '💸', status: 'locked' },
      { name: 'Send to Bank', icon: '🏧', status: 'locked' },
      { name: 'Autopay', icon: '🔄', status: 'locked' },
      { name: 'Cash Withdrawal', icon: '💵', status: 'locked' },
    ],
    steps: [
      {
        id: 'mobile',
        label: 'Step 1',
        title: 'Enter Mobile Number',
        desc: 'Enter your mobile number to get started with Spice Pay.',
        render: () => `
          <div class="input-group">
            <label class="input-label">Mobile Number</label>
            <input class="input-field prefilled" type="tel" value="+91 98765 43210" readonly />
            <div class="input-hint">📱 We'll send an OTP to verify this number</div>
          </div>
        `,
      },
      {
        id: 'otp',
        label: 'Step 2',
        title: 'Verify OTP',
        desc: 'Enter the 6-digit OTP sent to your mobile number.',
        render: () => `
          <div class="otp-inputs">
            <input class="otp-box filled" value="4" readonly maxlength="1" />
            <input class="otp-box filled" value="8" readonly maxlength="1" />
            <input class="otp-box filled" value="2" readonly maxlength="1" />
            <input class="otp-box filled" value="7" readonly maxlength="1" />
            <input class="otp-box filled" value="1" readonly maxlength="1" />
            <input class="otp-box filled" value="9" readonly maxlength="1" />
          </div>
          <div class="input-hint" style="text-align:center">✅ OTP auto-verified</div>
        `,
      },
      {
        id: 'name-dob',
        label: 'Step 3',
        title: 'Self-Declare Name & DOB',
        desc: 'Provide your name and date of birth. No document verification needed at this stage.',
        render: () => `
          <div class="input-group">
            <label class="input-label">Full Name</label>
            <input class="input-field prefilled" value="Rahul Sharma" readonly />
          </div>
          <div class="input-group">
            <label class="input-label">Date of Birth</label>
            <input class="input-field prefilled" value="15/08/1990" readonly />
          </div>
          <div class="info-card">
            <div style="font-size:12px;color:var(--text-muted);line-height:1.5">
              ℹ️ This is a self-declaration only. No document verification is required for browsing access.
            </div>
          </div>
        `,
      },
      {
        id: 'done',
        label: 'Complete',
        title: 'Registration Complete!',
        desc: 'You now have browse-only access to Spice Pay.',
        render: () => `
          <div class="completion-visual">
            <div class="check-circle">✓</div>
            <div class="completion-title">Welcome to Spice Pay!</div>
            <div class="completion-desc">You have browse-only access.<br>Complete KYC to unlock wallet & payments.</div>
          </div>
        `,
      },
    ],
  },
  2: {
    name: 'Small PPI Wallet',
    kycType: 'Minimum KYC — OVD Verification (Cl. 9.1)',
    badge: 'TIER 2',
    wallet: '₹10,000',
    walletAmount: '₹10,000',
    example: 'e.g. CRED',
    chips: ['₹10K Wallet', 'Bill Pay', 'Recharges'],
    chipIcons: ['💰', '🧾', '📱'],
    hasDeviceBinding: true,
    complianceNote: '⚠️ Must convert to Full KYC PPI within 24 months from issuance. Post 24 months: no further credits allowed — user can only spend remaining balance. (Ref: PPI MD Cl. 9.1)',
    limits: {
      maxBalance: '₹10,000',
      monthlyLoad: '₹10,000/month',
      monthlyDebit: '₹10,000/month',
      annualCap: '₹1,20,000/FY',
      p2pTransfer: '❌ Not Allowed',
      cashWithdrawal: '❌ Not Allowed',
    },
    services: [
      { name: 'Wallet (₹10K)', icon: '💰', status: 'active' },
      { name: 'Bill Pay (BBPS)', icon: '🧾', status: 'active' },
      { name: 'Recharges', icon: '📱', status: 'active' },
      { name: 'Merchant Pay', icon: '🏪', status: 'active' },
      { name: 'Explore FD', icon: '🏦', status: 'browse' },
      { name: 'Explore RD', icon: '📈', status: 'browse' },
      { name: 'Digi Gold', icon: '🪙', status: 'browse' },
      { name: 'Scan & Pay', icon: '📷', status: 'locked' },
      { name: 'P2P Transfer', icon: '💸', status: 'locked' },
      { name: 'Send to Bank', icon: '🏧', status: 'locked' },
      { name: 'Autopay', icon: '🔄', status: 'locked' },
      { name: 'Cash Withdrawal', icon: '💵', status: 'locked' },
    ],
    steps: [
      {
        id: 'ovd-select',
        label: 'Step 1',
        title: 'Select ID Document',
        desc: 'Submit any ONE Official Valid Document (OVD) number for minimum KYC verification.',
        render: () => `
          <div class="ovd-grid">
            <div class="ovd-option selected" data-ovd="pan">
              <span class="ovd-icon">🪪</span>PAN Card
            </div>
            <div class="ovd-option" data-ovd="aadhaar">
              <span class="ovd-icon">🆔</span>Aadhaar
            </div>
            <div class="ovd-option" data-ovd="dl">
              <span class="ovd-icon">🚗</span>Driving License
            </div>
            <div class="ovd-option" data-ovd="voter">
              <span class="ovd-icon">🗳️</span>Voter ID
            </div>
            <div class="ovd-option" data-ovd="passport">
              <span class="ovd-icon">📕</span>Passport
            </div>
          </div>
        `,
      },
      {
        id: 'ovd-number',
        label: 'Step 2',
        title: 'Enter PAN Number',
        desc: `Enter your PAN card number. We'll validate the format and verify via issuer database.`,
        render: () => `
          <div class="input-group">
            <label class="input-label">PAN Number</label>
            <input class="input-field prefilled" value="ABCDE1234F" readonly />
            <div class="input-hint">✅ PAN format validated • Verified via NSDL</div>
          </div>
          <div class="info-card">
            <div class="info-row"><span class="info-label">Document</span><span class="info-value">PAN Card</span></div>
            <div class="info-row"><span class="info-label">Verification</span><span class="info-value" style="color:var(--green)">✅ Issuer DB Verified</span></div>
            <div class="info-row"><span class="info-label">Wallet Tier</span><span class="info-value">Small PPI (₹10K)</span></div>
          </div>
        `,
      },
      {
        id: 'self-declare',
        label: 'Step 3',
        title: 'Self Declaration',
        desc: 'Confirm your identity details as a self-declaration for minimum KYC.',
        render: () => `
          <div class="input-group">
            <label class="input-label">Full Name (as on ID)</label>
            <input class="input-field prefilled" value="Rahul Sharma" readonly />
          </div>
          <div class="input-group">
            <label class="input-label">Unique ID Number</label>
            <input class="input-field prefilled" value="ABCDE1234F" readonly />
          </div>
          <div class="consent-box">
            <div class="consent-title">📋 Self-Declaration</div>
            <div class="consent-text">I hereby declare that the information provided above is true, correct, and complete to the best of my knowledge. I understand that any false statement may result in account suspension.</div>
            <div class="consent-check">
              <input type="checkbox" id="consent-t2" checked />
              <label for="consent-t2">I confirm the above declaration</label>
            </div>
          </div>
        `,
      },
      {
        id: 'device-binding',
        label: 'Step 4',
        title: 'Device Binding',
        desc: 'Your wallet is being securely bound to this device for safety.',
        render: () => `
          <div class="device-binding-visual">
            <div class="device-icon-wrapper">
              <div class="binding-ring"></div>
              <div class="binding-ring"></div>
              <div class="binding-ring"></div>
              <span class="phone-icon">📱</span>
              <span class="lock-icon">🔒</span>
            </div>
            <div class="binding-status">✅ Device Bound Successfully</div>
            <div class="binding-desc">This wallet is now securely tied to your device.<br>Only this device can authorize transactions.</div>
          </div>
          <div class="info-card">
            <div class="info-row"><span class="info-label">Device ID</span><span class="info-value" style="font-family:monospace;font-size:11px">SP-DEV-8A3F…2B1C</span></div>
            <div class="info-row"><span class="info-label">Binding Status</span><span class="info-value" style="color:var(--green)">Active</span></div>
            <div class="info-row"><span class="info-label">Bound On</span><span class="info-value">${new Date().toLocaleDateString('en-IN')}</span></div>
          </div>
        `,
      },
      {
        id: 'done',
        label: 'Complete',
        title: 'Small PPI Wallet Activated!',
        desc: 'Your ₹10,000 wallet is now ready with minimum KYC.',
        render: () => `
          <div class="completion-visual">
            <div class="check-circle">✓</div>
            <div class="completion-title">₹10K Wallet Activated!</div>
            <div class="completion-desc">Small PPI wallet is ready.<br>P2M payments, bill pay & recharges unlocked.</div>
          </div>
        `,
      },
    ],
  },
  3: {
    name: 'Aadhaar OTP Wallet',
    kycType: 'Aadhaar e-KYC — OTP Based (Intermediate)',
    badge: 'TIER 3',
    wallet: '₹1,00,000',
    walletAmount: '₹1,00,000',
    example: 'e.g. PhonePe',
    chips: ['₹1L Wallet', 'Scan & Pay', 'P2P'],
    chipIcons: ['💰', '📷', '💸'],
    hasDeviceBinding: true,
    complianceNote: '⚠️ Must complete CDD (Customer Due Diligence) within 12 months (KYC MD Cl. 17). If balance exceeds ₹1L → account freezes. If deposits exceed ₹2L/FY → account becomes non-operational. V-CIP or in-person verification needed for upgrade.',
    limits: {
      maxBalance: '₹1,00,000',
      monthlyLoad: 'Per policy',
      monthlyDebit: 'Per policy',
      annualCap: '₹2,00,000/FY',
      p2pTransfer: '✅ Allowed',
      cashWithdrawal: '❌ Not Allowed',
      borrowal: '₹60,000/year (Term Loans)',
    },
    services: [
      { name: 'Wallet (₹1L)', icon: '💰', status: 'active' },
      { name: 'P2P Transfer', icon: '💸', status: 'active' },
      { name: 'Scan & Pay', icon: '📷', status: 'active' },
      { name: 'Bill Pay (BBPS)', icon: '🧾', status: 'active' },
      { name: 'Recharges', icon: '📱', status: 'active' },
      { name: 'Merchant Pay', icon: '🏪', status: 'active' },
      { name: 'FD Booking', icon: '🏦', status: 'active' },
      { name: 'RD Booking', icon: '📈', status: 'active' },
      { name: 'Digi Gold', icon: '🪙', status: 'active' },
      { name: 'Send Money', icon: '📤', status: 'active' },
      { name: 'Send to Bank', icon: '🏧', status: 'locked' },
      { name: 'Autopay', icon: '🔄', status: 'locked' },
      { name: 'Cash Withdrawal', icon: '💵', status: 'locked' },
    ],
    steps: [
      {
        id: 'aadhaar-input',
        label: 'Step 1',
        title: 'Enter Aadhaar Number',
        desc: 'Provide your 12-digit Aadhaar number for e-KYC verification via UIDAI.',
        render: () => `
          <div class="input-group">
            <label class="input-label">Aadhaar Number</label>
            <input class="input-field prefilled" value="XXXX XXXX 4321" readonly />
            <div class="input-hint">🔐 Aadhaar number is masked for security</div>
          </div>
          <div class="info-card">
            <div class="info-row"><span class="info-label">Verification</span><span class="info-value">UIDAI e-KYC</span></div>
            <div class="info-row"><span class="info-label">Mode</span><span class="info-value">AUA/KUA Compliant</span></div>
          </div>
        `,
      },
      {
        id: 'consent',
        label: 'Step 2',
        title: 'Provide Consent',
        desc: 'As per UIDAI guidelines, your explicit consent is required for Aadhaar e-KYC.',
        render: () => `
          <div class="consent-box">
            <div class="consent-title">🔏 Aadhaar e-KYC Consent</div>
            <div class="consent-text">
              I, the Aadhaar holder, hereby give my voluntary consent to Spice Pay (AUA/KUA) to:
              <br><br>• Authenticate my Aadhaar via UIDAI
              <br>• Obtain my e-KYC data (Name, DOB, Gender, Address, Photo)
              <br>• Use this data for PPI wallet creation and KYC compliance
              <br><br>I understand that my Aadhaar data will be handled as per the Aadhaar Act 2016 and IT Act 2000.
            </div>
            <div class="consent-check">
              <input type="checkbox" id="consent-t3" checked />
              <label for="consent-t3">I provide my voluntary consent for Aadhaar e-KYC</label>
            </div>
          </div>
        `,
      },
      {
        id: 'aadhaar-otp',
        label: 'Step 3',
        title: 'Verify Aadhaar OTP',
        desc: 'Enter the OTP sent to your Aadhaar-linked mobile number by UIDAI.',
        render: () => `
          <div class="otp-inputs">
            <input class="otp-box filled" value="7" readonly maxlength="1" />
            <input class="otp-box filled" value="3" readonly maxlength="1" />
            <input class="otp-box filled" value="5" readonly maxlength="1" />
            <input class="otp-box filled" value="9" readonly maxlength="1" />
            <input class="otp-box filled" value="2" readonly maxlength="1" />
            <input class="otp-box filled" value="6" readonly maxlength="1" />
          </div>
          <div class="input-hint" style="text-align:center">✅ Aadhaar OTP verified via UIDAI</div>
          <div class="info-card" style="margin-top:20px">
            <div class="info-row"><span class="info-label">Name</span><span class="info-value">Rahul Sharma</span></div>
            <div class="info-row"><span class="info-label">DOB</span><span class="info-value">15/08/1990</span></div>
            <div class="info-row"><span class="info-label">Gender</span><span class="info-value">Male</span></div>
            <div class="info-row"><span class="info-label">e-KYC Status</span><span class="info-value" style="color:var(--green)">✅ Verified</span></div>
          </div>
        `,
      },
      {
        id: 'device-binding',
        label: 'Step 4',
        title: 'Device Binding',
        desc: 'Your wallet is being securely bound to this device for safety.',
        render: () => `
          <div class="device-binding-visual">
            <div class="device-icon-wrapper">
              <div class="binding-ring"></div>
              <div class="binding-ring"></div>
              <div class="binding-ring"></div>
              <span class="phone-icon">📱</span>
              <span class="lock-icon">🔒</span>
            </div>
            <div class="binding-status">✅ Device Bound Successfully</div>
            <div class="binding-desc">This wallet is now securely tied to your device.<br>Only this device can authorize transactions.</div>
          </div>
          <div class="info-card">
            <div class="info-row"><span class="info-label">Device ID</span><span class="info-value" style="font-family:monospace;font-size:11px">SP-DEV-9C4E…7D3A</span></div>
            <div class="info-row"><span class="info-label">Binding Status</span><span class="info-value" style="color:var(--green)">Active</span></div>
            <div class="info-row"><span class="info-label">Bound On</span><span class="info-value">${new Date().toLocaleDateString('en-IN')}</span></div>
          </div>
        `,
      },
      {
        id: 'done',
        label: 'Complete',
        title: 'Aadhaar e-KYC Complete!',
        desc: 'Your ₹1,00,000 wallet is now activated with Aadhaar OTP verification.',
        render: () => `
          <div class="completion-visual">
            <div class="check-circle">✓</div>
            <div class="completion-title">₹1L Wallet Activated!</div>
            <div class="completion-desc">Aadhaar e-KYC verified via UIDAI.<br>P2P, Scan & Pay, FD, RD & Digi Gold unlocked.</div>
          </div>
        `,
      },
    ],
  },
  4: {
    name: 'Full KYC Wallet',
    kycType: 'Full KYC — CKYC + Video KYC (Cl. 9.2)',
    badge: 'TIER 4',
    wallet: '₹2,00,000',
    walletAmount: '₹2,00,000',
    example: 'e.g. MobiKwik',
    chips: ['₹2L Wallet', 'All Services', 'Cash Withdrawal'],
    chipIcons: ['💎', '⭐', '💵'],
    hasDeviceBinding: true,
    complianceNote: null,
    limits: {
      maxBalance: '₹2,00,000',
      monthlyLoad: 'Per issuer policy',
      monthlyDebit: 'Per issuer policy',
      annualCap: 'Per issuer policy',
      p2pTransfer: '✅ Allowed',
      cashWithdrawal: '₹10,000/month (₹2,000/txn)',
      preBeneficiary: '₹2,00,000/month',
      otherTransfer: '₹10,000/month',
    },
    services: [
      { name: 'Wallet (₹2L)', icon: '💎', status: 'active' },
      { name: 'P2P Transfer', icon: '💸', status: 'active' },
      { name: 'Scan & Pay', icon: '📷', status: 'active' },
      { name: 'Bill Pay (BBPS)', icon: '🧾', status: 'active' },
      { name: 'Recharges', icon: '📱', status: 'active' },
      { name: 'Merchant Pay', icon: '🏪', status: 'active' },
      { name: 'FD Booking', icon: '🏦', status: 'active' },
      { name: 'RD Booking', icon: '📈', status: 'active' },
      { name: 'Digi Gold', icon: '🪙', status: 'active' },
      { name: 'Send to Bank', icon: '🏧', status: 'active' },
      { name: 'Autopay', icon: '🔄', status: 'active' },
      { name: 'Cash Withdrawal', icon: '💵', status: 'active' },
    ],
    steps: [
      {
        id: 'pan-verify',
        label: 'Step 1',
        title: 'PAN Verification',
        desc: 'Your PAN card details will be verified via NSDL/UTIITSL for Full KYC.',
        render: () => `
          <div class="input-group">
            <label class="input-label">PAN Number</label>
            <input class="input-field prefilled" value="ABCDE1234F" readonly />
            <div class="input-hint">✅ Verified via NSDL • Name matched</div>
          </div>
          <div class="info-card">
            <div class="info-row"><span class="info-label">Name on PAN</span><span class="info-value">Rahul Sharma</span></div>
            <div class="info-row"><span class="info-label">PAN Status</span><span class="info-value" style="color:var(--green)">✅ Active</span></div>
            <div class="info-row"><span class="info-label">Verification</span><span class="info-value">NSDL Database</span></div>
          </div>
        `,
      },
      {
        id: 'selfie',
        label: 'Step 2',
        title: 'Live Selfie Capture',
        desc: 'Capture a live selfie for liveness detection and face match verification.',
        render: () => `
          <div class="video-kyc-visual">
            <div class="selfie-frame">🤳</div>
            <div class="binding-status" style="margin-bottom:6px">✅ Liveness Verified</div>
            <div class="binding-desc">Face match score: 98.7%<br>Anti-spoofing check passed</div>
          </div>
          <div class="info-card">
            <div class="info-row"><span class="info-label">Liveness</span><span class="info-value" style="color:var(--green)">✅ Passed</span></div>
            <div class="info-row"><span class="info-label">Face Match</span><span class="info-value" style="color:var(--green)">98.7%</span></div>
            <div class="info-row"><span class="info-label">Geo-Tag</span><span class="info-value">19.07°N, 72.87°E</span></div>
          </div>
        `,
      },
      {
        id: 'video-kyc',
        label: 'Step 3',
        title: 'Video KYC Call',
        desc: 'A trained KYC executive will verify your identity via live video call (V-CIP).',
        render: () => `
          <div class="video-kyc-visual">
            <div class="video-frame">
              <span class="video-face">👨‍💼</span>
              <div class="video-overlay"><span>🟢 KYC Executive — Connected</span></div>
            </div>
            <div class="binding-status" style="margin-top:16px">✅ Video KYC Completed</div>
            <div class="binding-desc">
              PAN card shown & verified on camera<br>
              Identity confirmed by KYC executive<br>
              Audit trail & recording saved
            </div>
          </div>
        `,
      },
      {
        id: 'income-nominee',
        label: 'Step 4',
        title: 'Income & Nominee Details',
        desc: 'Provide your income range and add a nominee for your wallet.',
        render: () => `
          <div class="input-group">
            <label class="input-label">Annual Income Range</label>
            <select class="input-field select-field" style="color:var(--green)">
              <option selected>₹5L – ₹10L</option>
            </select>
          </div>
          <div style="font-size:14px;font-weight:700;margin:20px 0 14px">👤 Nominee Details</div>
          <div class="nominee-grid">
            <div class="input-group">
              <label class="input-label">Name</label>
              <input class="input-field prefilled" value="Priya Sharma" readonly />
            </div>
            <div class="input-group">
              <label class="input-label">Relationship</label>
              <input class="input-field prefilled" value="Spouse" readonly />
            </div>
            <div class="input-group">
              <label class="input-label">DOB</label>
              <input class="input-field prefilled" value="22/03/1992" readonly />
            </div>
            <div class="input-group">
              <label class="input-label">Share %</label>
              <input class="input-field prefilled" value="100%" readonly />
            </div>
          </div>
          <div class="info-card">
            <div class="info-row"><span class="info-label">CKYC Upload</span><span class="info-value" style="color:var(--green)">✅ Registry Updated</span></div>
          </div>
        `,
      },
      {
        id: 'device-binding',
        label: 'Step 5',
        title: 'Device Binding',
        desc: 'Your wallet is being securely bound to this device for safety.',
        render: () => `
          <div class="device-binding-visual">
            <div class="device-icon-wrapper">
              <div class="binding-ring"></div>
              <div class="binding-ring"></div>
              <div class="binding-ring"></div>
              <span class="phone-icon">📱</span>
              <span class="lock-icon">🔒</span>
            </div>
            <div class="binding-status">✅ Device Bound Successfully</div>
            <div class="binding-desc">This wallet is now securely tied to your device.<br>Only this device can authorize transactions.</div>
          </div>
          <div class="info-card">
            <div class="info-row"><span class="info-label">Device ID</span><span class="info-value" style="font-family:monospace;font-size:11px">SP-DEV-2F7B…4E9D</span></div>
            <div class="info-row"><span class="info-label">Binding Status</span><span class="info-value" style="color:var(--green)">Active</span></div>
            <div class="info-row"><span class="info-label">Bound On</span><span class="info-value">${new Date().toLocaleDateString('en-IN')}</span></div>
          </div>
        `,
      },
      {
        id: 'done',
        label: 'Complete',
        title: 'Full KYC Complete!',
        desc: 'All services are now unlocked with maximum limits.',
        render: () => `
          <div class="completion-visual">
            <div class="check-circle">✓</div>
            <div class="completion-title">₹2L Wallet Activated!</div>
            <div class="completion-desc">Full KYC verified via Video KYC + CKYC.<br>All services unlocked — terminal KYC state.</div>
          </div>
        `,
      },
    ],
  },
};


// ==========================================
// APP STATE
// ==========================================

let currentScreen = 'landing'; // 'landing' | 'flow' | 'home'
let currentTier = null;
let currentStep = 0;

const app = document.getElementById('app');

// ==========================================
// RENDER: Landing Screen
// ==========================================

function renderLanding() {
  currentScreen = 'landing';
  currentTier = null;
  currentStep = 0;

  app.innerHTML = `
    <div class="screen active" id="screen-landing">
      <div class="landing-header">
        <div class="brand-logo">Spice Pay</div>
        <div class="brand-sub">Powered by Spice Money</div>
      </div>
      <div class="landing-title">KYC Onboarding Options</div>
      <div class="landing-desc">Choose a KYC tier to walk through the onboarding flow<br>and see what services get unlocked.</div>
      <div class="tier-cards">
        ${Object.entries(TIERS).map(([tier, data]) => `
          <div class="tier-card" data-tier="${tier}" id="tier-card-${tier}">
            <div class="tier-top">
              <span class="tier-badge">${data.badge}</span>
              <span class="tier-wallet-badge">${data.wallet}</span>
            </div>
            <div class="tier-name">${data.name}</div>
            <div class="tier-kyc-type">${data.kycType}</div>
            <div class="tier-services-row">
              ${data.chips.map((chip, i) => `
                <span class="tier-service-chip"><span class="chip-icon">${data.chipIcons[i]}</span>${chip}</span>
              `).join('')}
            </div>
            <div class="tier-example">${data.example}</div>
          </div>
        `).join('')}
      </div>
      <div class="regulatory-footer" style="margin-top:24px">
        <p>
          📜 <strong>Regulatory References:</strong><br>
          • PPI Master Directions — Clause 9.1 (Small PPI) & 9.2 (Full KYC PPI)<br>
          • KYC Master Directions — Clause 17 (Aadhaar OTP → CDD)<br>
          • Small → Full KYC: 24 months | Aadhaar OTP → CDD: 12 months
        </p>
      </div>
    </div>
  `;

  // Bind click events
  document.querySelectorAll('.tier-card').forEach(card => {
    card.addEventListener('click', () => {
      const tier = parseInt(card.dataset.tier);
      startFlow(tier);
    });
  });
}


// ==========================================
// RENDER: KYC Flow Screen
// ==========================================

function startFlow(tier) {
  currentScreen = 'flow';
  currentTier = tier;
  currentStep = 0;
  renderFlow();
}

function renderFlow() {
  const tier = TIERS[currentTier];
  const steps = tier.steps;
  const step = steps[currentStep];
  const isLast = step.id === 'done';

  app.innerHTML = `
    <div class="screen active" id="screen-flow">
      <div class="flow-header">
        <button class="back-btn" id="flow-back-btn">←</button>
        <div>
          <div class="flow-title">${tier.name}</div>
          <div class="flow-subtitle">${tier.kycType}</div>
        </div>
      </div>
      <div class="progress-bar">
        ${steps.map((s, i) => `
          <div class="progress-segment ${i < currentStep ? 'done' : ''} ${i === currentStep ? 'active' : ''}"></div>
        `).join('')}
      </div>
      <div class="step-content" key="${step.id}-${currentStep}">
        <div class="step-label">${step.label}</div>
        <div class="step-title">${step.title}</div>
        <div class="step-desc">${step.desc}</div>
        ${step.render()}
        <button class="btn-continue" id="flow-continue-btn">
          ${isLast ? '🏠 Go to Spice Pay Home' : 'Continue →'}
        </button>
      </div>
    </div>
  `;

  // Back button
  document.getElementById('flow-back-btn').addEventListener('click', () => {
    if (currentStep === 0) {
      renderLanding();
    } else {
      currentStep--;
      renderFlow();
    }
  });

  // Continue button
  document.getElementById('flow-continue-btn').addEventListener('click', () => {
    if (isLast) {
      renderHome();
    } else {
      currentStep++;
      renderFlow();
    }
  });

  // OVD selection (Tier 2)
  document.querySelectorAll('.ovd-option').forEach(opt => {
    opt.addEventListener('click', () => {
      document.querySelectorAll('.ovd-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
    });
  });
}


// ==========================================
// RENDER: Home Screen
// ==========================================

function renderHome() {
  currentScreen = 'home';
  const tier = TIERS[currentTier];
  const t = currentTier;

  const activeServices = tier.services.filter(s => s.status === 'active');
  const browseServices = tier.services.filter(s => s.status === 'browse');
  const lockedServices = tier.services.filter(s => s.status === 'locked');

  app.innerHTML = `
    <div class="screen active" id="screen-home">
      <div class="home-header">
        <div class="home-brand">Spice Pay</div>
        <span class="home-tier-badge tier-${t}-bg">${tier.badge} — ${tier.name}</span>
      </div>

      <!-- Wallet Card -->
      <div class="wallet-card" data-tier="${t}">
        ${t === 1 ? `
          <div class="no-wallet-state">
            <div class="empty-icon">🚫</div>
            <div class="wallet-label" style="color:var(--text-muted)">No Wallet Created</div>
            <p>Browse-only access. Complete KYC to activate your wallet.</p>
          </div>
        ` : `
          <div class="wallet-label">Wallet Balance</div>
          <div class="wallet-balance">${tier.walletAmount}</div>
          <div class="wallet-limits">
            <div class="wallet-limit-item">
              <strong>${tier.limits.maxBalance}</strong>Max Balance
            </div>
            ${tier.limits.annualCap !== 'Per issuer policy' ? `
            <div class="wallet-limit-item">
              <strong>${tier.limits.annualCap}</strong>Annual Cap
            </div>` : ''}
            ${tier.limits.cashWithdrawal.startsWith('₹') ? `
            <div class="wallet-limit-item">
              <strong>${tier.limits.cashWithdrawal.split(' ')[0]}</strong>Cash/Month
            </div>` : ''}
          </div>
        `}
      </div>

      <!-- Device Binding Status -->
      ${tier.hasDeviceBinding ? `
        <div class="device-status">
          <span class="status-dot"></span>
          <span>🔒 Device Bound</span>
          <span class="device-id">SP-DEV-…${Math.random().toString(36).substring(2, 6).toUpperCase()}</span>
        </div>
      ` : ''}

      <!-- Compliance Banner -->
      ${tier.complianceNote ? `
        <div class="compliance-banner">
          <span class="banner-icon">⚠️</span>
          <span class="banner-text">${tier.complianceNote}</span>
        </div>
      ` : (t === 4 ? `
        <div class="compliance-banner" style="background:var(--green-soft);border-color:rgba(46,125,50,0.2)">
          <span class="banner-icon">✅</span>
          <span class="banner-text" style="color:var(--green)">Terminal KYC State — No further upgrade needed. Periodic re-verification per RBI schedule. All services fully unlocked.</span>
        </div>
      ` : '')}

      <!-- Active Services -->
      ${activeServices.length > 0 ? `
        <div class="services-section-title">✅ Active Services (${activeServices.length})</div>
        <div class="services-grid">
          ${activeServices.map(s => `
            <div class="service-item active">
              <span class="service-icon">${s.icon}</span>
              <span class="service-name">${s.name}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Browse Only -->
      ${browseServices.length > 0 ? `
        <div class="services-section-title">👁️ Browse Only (${browseServices.length})</div>
        <div class="services-grid">
          ${browseServices.map(s => `
            <div class="service-item browse-only">
              <span class="service-icon">${s.icon}</span>
              <span class="service-name">${s.name}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Locked Services -->
      ${lockedServices.length > 0 ? `
        <div class="services-section-title">🔒 Locked Services (${lockedServices.length})</div>
        <div class="services-grid">
          ${lockedServices.map(s => `
            <div class="service-item locked">
              <span class="service-icon">${s.icon}</span>
              <span class="service-name">${s.name}</span>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <!-- Limits Table -->
      <div class="limits-section">
        <div class="limits-title">📊 Limits & Restrictions</div>
        ${Object.entries(tier.limits).map(([key, val]) => `
          <div class="limit-row">
            <span class="limit-label">${formatLimitLabel(key)}</span>
            <span class="limit-value ${val === 'N/A' || val.includes('Not Allowed') ? 'na' : ''}">${val}</span>
          </div>
        `).join('')}
      </div>

      <!-- Regulatory Footer -->
      <div class="regulatory-footer">
        <p>
          📜 <strong>Regulatory Ref:</strong>
          ${t === 2 ? 'PPI MD Clause 9.1 — Small PPI (Pg 10)' : ''}
          ${t === 3 ? 'KYC MD Clause 17 — Aadhaar OTP → CDD (Pg 26)' : ''}
          ${t === 4 ? 'PPI MD Clause 9.2 — Full KYC PPI (Pg 10)' : ''}
          ${t === 1 ? 'No regulatory tier — browse-only access' : ''}
        </p>
      </div>

      <button class="btn-back-options" id="back-to-options">← Back to KYC Options</button>
    </div>
  `;

  document.getElementById('back-to-options').addEventListener('click', renderLanding);
}

function formatLimitLabel(key) {
  const labels = {
    maxBalance: 'Max Balance',
    monthlyLoad: 'Monthly Load',
    monthlyDebit: 'Monthly Debit',
    annualCap: 'Annual Cap',
    p2pTransfer: 'P2P Transfer',
    cashWithdrawal: 'Cash Withdrawal',
    borrowal: 'Borrowal Limit',
    preBeneficiary: 'Pre-Reg. Beneficiary',
    otherTransfer: 'Other Transfers',
  };
  return labels[key] || key;
}


// ==========================================
// INIT
// ==========================================
renderLanding();
