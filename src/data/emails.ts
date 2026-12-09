export type Email = {
  id: string;
  from: string;
  fromAddress: string;
  subject: string;
  preview: string;
  body: string;
  isPhish: boolean;
  tell: string;
};

export const EMAILS: Email[] = [
  {
    id: "1",
    from: "Nimbus Security Team",
    fromAddress: "no-reply@nimbus.com",
    subject: "Important: Reset your password after recent incident",
    preview: "Following our security notice, please update your password at your convenience...",
    body: "Hi there,\n\nAs mentioned in our public security update, we recommend rotating your password. You can do this anytime by visiting nimbus.com and signing in normally — no link in this email required.\n\nWe will never ask for your password or 2FA code by email.\n\n— The Nimbus Security Team",
    isPhish: false,
    tell: "No urgent links, no requests for credentials, and it tells you to navigate to the site yourself. Classic legit hallmarks.",
  },
  {
    id: "2",
    from: "Nimbus Support",
    fromAddress: "secure-alerts@nimbus-verify-account.co",
    subject: "🚨 URGENT: Account suspended in 24 hours — VERIFY NOW",
    preview: "Your account will be permanently deleted unless you confirm your identity immediately...",
    body: "Dear Valued Customer,\n\nDue to the recent breach we MUST verify your account within 24 hours or it will be PERMANENTLY DELETED.\n\nClick here to verify: http://nimbus-verify-account.co/login\n\nEnter your password and full credit card to confirm.\n\nThank you,\nNimbus",
    isPhish: true,
    tell: "Look at the sender domain: nimbus-verify-account.co, not nimbus.com. Plus urgency, threats, and a request for your password + card. Triple red flag.",
  },
  {
    id: "3",
    from: "Sarah Chen, Nimbus CEO",
    fromAddress: "sarah.chen@nimbus.com",
    subject: "A personal note about last week's incident",
    preview: "I want to personally apologize and walk you through what happened and what we're doing about it...",
    body: "Hi,\n\nI'm writing personally to apologize for the data exposure last week. We've published a full post-mortem on our blog, and our team is available at support@nimbus.com if you have questions.\n\nNo action is required from you at this time.\n\nSarah Chen\nCEO, Nimbus",
    isPhish: false,
    tell: "Matching domain, no scary CTA, no link to click, and it explicitly says no action required. A real apology email looks like this.",
  },
  {
    id: "4",
    from: "Nimbus Rewards",
    fromAddress: "rewards@nimb0us-support.com",
    subject: "Claim your $250 compensation for the breach",
    preview: "We're so sorry. Click below to claim your apology credit before Friday!",
    body: "Hello Customer,\n\nAs an apology for the breach, you are eligible for a $250 credit. Claim within 48 hours or forfeit forever.\n\nClaim here: http://nimb0us-support.com/claim\n\n(You'll need to provide your bank login to receive the credit.)\n\nNimbus Rewards Team",
    isPhish: true,
    tell: "Spot the zero in 'nimb0us'? Typosquatted domain. Plus surprise money + urgency + asking for your bank login = textbook scam.",
  },
  {
    id: "5",
    from: "Nimbus",
    fromAddress: "notifications@nimbus.com",
    subject: "Your monthly account summary is ready",
    preview: "Here's a recap of your activity this month. Sign in to nimbus.com to view details.",
    body: "Hi,\n\nYour September summary is ready. Sign in at nimbus.com when convenient to view it.\n\nIf you have questions, reply to this email or visit our help center.\n\n— Nimbus",
    isPhish: false,
    tell: "Routine summary, real domain, no urgency, no link required. Boring = often legit.",
  },
];
