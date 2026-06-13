export function formatComplaintStatus(status: string): string {
  if (status === 'in-progress') return 'In Progress'
  if (status === 'resolved' || status === 'closed') return 'Resolved'
  return 'Open'
}

export function formatLeaveStatus(status: string): string {
  const map: Record<string, string> = {
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
    cancelled: 'Cancelled',
  }
  return map[status?.toLowerCase()] ?? status
}

export function formatVisitorStatus(status: string): string {
  const map: Record<string, string> = {
    pending: 'Pending',
    approved: 'Approved',
    rejected: 'Rejected',
    visited: 'Visited',
  }
  return map[status?.toLowerCase()] ?? status
}

export function formatDate(value?: string | null): string {
  if (!value) return '—'
  return value.slice(0, 10)
}

export function daysBetween(from: string, to: string): number {
  const start = new Date(from)
  const end = new Date(to)
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1
  return Math.max(1, Math.ceil((end.getTime() - start.getTime()) / 86400000) + 1)
}

export const COMPLAINT_TIMELINE = ['Submitted', 'Reviewed', 'Assigned', 'Resolved']
