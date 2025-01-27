export interface Invoice {
  id?: string
  invoiceNumber: string
  vendorName: string
  date: string
  dueDate: string
  status: 'pending' | 'approved' | 'rejected'
  department: string
  notes: string
  fileUrl: string
  files: string[] // Array of file URLs
  uploadedAt: string // Add upload timestamp
  uploadedBy: string // Add who uploaded the file
} 