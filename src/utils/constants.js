export const API_BASE_URL = 'https://cleanstream-backend.onrender.com/api/v1';

export const POST_STATUS = {
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  REJECTED: 'REJECTED',
  FLAGGED: 'FLAGGED',
};

export const USER_ROLES = {
  USER: 'USER',
  MODERATOR: 'MODERATOR',
  ADMIN: 'ADMIN',
};

export const STATUS_CONFIG = {
  [POST_STATUS.APPROVED]: {
    label: 'Approved',
    color: 'text-status-approved',
    bg: 'bg-status-approved/10',
    border: 'border-status-approved/30',
    dot: 'bg-status-approved',
  },
  [POST_STATUS.PENDING]: {
    label: 'Pending',
    color: 'text-status-pending',
    bg: 'bg-status-pending/10',
    border: 'border-status-pending/30',
    dot: 'bg-status-pending',
  },
  [POST_STATUS.REJECTED]: {
    label: 'Rejected',
    color: 'text-status-rejected',
    bg: 'bg-status-rejected/10',
    border: 'border-status-rejected/30',
    dot: 'bg-status-rejected',
  },
  [POST_STATUS.FLAGGED]: {
    label: 'Flagged',
    color: 'text-status-flagged',
    bg: 'bg-status-flagged/10',
    border: 'border-status-flagged/30',
    dot: 'bg-status-flagged',
  },
};
