import type { CommissionInquiryPayload } from '../types/content';

export interface CommissionValidationErrors {
  fullName?: string;
  email?: string;
  projectType?: string;
  brief?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateCommissionInquiry(
  payload: CommissionInquiryPayload,
): CommissionValidationErrors {
  const errors: CommissionValidationErrors = {};

  const name = payload.fullName.trim();
  if (!name) {
    errors.fullName = 'Please enter your name.';
  } else if (name.length > 120) {
    errors.fullName = 'Name must be 120 characters or fewer.';
  }

  const email = payload.email.trim();
  if (!email) {
    errors.email = 'Please enter a valid email address.';
  } else if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email format (for example, name@domain.com).';
  }

  if (!payload.projectType.trim()) {
    errors.projectType = 'Please select a project typology.';
  }

  const brief = payload.brief.trim();
  if (!brief) {
    errors.brief = 'Please share a brief overview of your site, location, or goals.';
  } else if (brief.length < 15) {
    errors.brief = 'Please include a few more details (at least 15 characters).';
  } else if (brief.length > 2000) {
    errors.brief = 'Project brief must be 2,000 characters or fewer.';
  }

  return errors;
}

export interface CommissionSubmissionResult {
  referenceId: string;
  submittedAt: string;
}

/**
 * Isolated form delivery adapter seam.
 * Template buyers can replace the body below with a fetch() call to Formspree,
 * Web3Forms, Resend, HubSpot, or a custom API endpoint without changing UI components.
 */
export async function submitCommissionInquiry(
  payload: CommissionInquiryPayload,
): Promise<CommissionSubmissionResult> {
  // Honeypot guard for buyer-connected endpoints
  if (payload.companyWebsite && payload.companyWebsite.trim().length > 0) {
    return {
      referenceId: 'VLR-IGNORED',
      submittedAt: new Date().toISOString(),
    };
  }

  // Brief deliberate delay so tactile submitting feedback reads naturally
  await new Promise((resolve) => window.setTimeout(resolve, 420));

  const code = Math.floor(1000 + Math.random() * 9000);
  return {
    referenceId: `VLR-${new Date().getFullYear()}-${code}`,
    submittedAt: new Date().toISOString(),
  };
}
