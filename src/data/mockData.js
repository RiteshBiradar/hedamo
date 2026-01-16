// Mock data - static product database
export const mockProducts = [
  {
    id: '1',
    name: 'Financial Derivatives Registry',
    category: 'Financial Instruments',
    producer: 'Global Markets Authority',
    status: 'Published',
    lastUpdated: '2025-11-15T10:30:00Z',
    description: 'Comprehensive registry of standardized derivative instruments and their specifications.',
    declaredOn: '2025-11-15T10:30:00Z',
    evidenceCount: 12,
    versions: [
      {
        date: '2025-11-15T10:30:00Z',
        status: 'Published',
        description: 'Current published version'
      },
      {
        date: '2025-11-10T14:20:00Z',
        status: 'Submitted',
        description: 'Submitted for review'
      },
      {
        date: '2025-11-05T09:15:00Z',
        status: 'Draft',
        description: 'Initial draft'
      }
    ]
  },
  {
    id: '2',
    name: 'Pharmaceutical Product Safety Data',
    category: 'Healthcare',
    producer: 'National Health Commission',
    status: 'Published',
    lastUpdated: '2025-11-12T08:45:00Z',
    description: 'Adverse event reporting and drug safety information for regulated pharmaceuticals.',
    declaredOn: '2025-11-12T08:45:00Z',
    evidenceCount: 24,
    versions: [
      {
        date: '2025-11-12T08:45:00Z',
        status: 'Published',
        description: 'Q4 update published'
      },
      {
        date: '2025-10-25T11:00:00Z',
        status: 'Published',
        description: 'Q3 update published'
      }
    ]
  },
  {
    id: '3',
    name: 'Environmental Compliance Metrics',
    category: 'Environmental',
    producer: 'Environmental Protection Agency',
    status: 'Submitted',
    lastUpdated: '2025-11-18T15:30:00Z',
    description: 'Industrial facility emissions and environmental monitoring standards.',
    declaredOn: '2025-11-18T15:30:00Z',
    evidenceCount: 8,
    versions: [
      {
        date: '2025-11-18T15:30:00Z',
        status: 'Submitted',
        description: 'New submission under review'
      },
      {
        date: '2025-10-01T09:00:00Z',
        status: 'Published',
        description: 'Previous published version'
      }
    ]
  },
  {
    id: '4',
    name: 'Housing Loan Standards',
    category: 'Financial Instruments',
    producer: 'Federal Banking Authority',
    status: 'Draft',
    lastUpdated: '2025-11-16T13:20:00Z',
    description: 'Standardized loan product definitions and underwriting criteria.',
    declaredOn: '2025-11-16T13:20:00Z',
    evidenceCount: 5,
    versions: [
      {
        date: '2025-11-16T13:20:00Z',
        status: 'Draft',
        description: 'Work in progress'
      }
    ]
  },
  {
    id: '5',
    name: 'Clinical Trial Data Standards',
    category: 'Healthcare',
    producer: 'Medical Research Institute',
    status: 'Published',
    lastUpdated: '2025-11-11T10:00:00Z',
    description: 'Data collection and reporting standards for clinical research studies.',
    declaredOn: '2025-11-11T10:00:00Z',
    evidenceCount: 16,
    versions: [
      {
        date: '2025-11-11T10:00:00Z',
        status: 'Published',
        description: 'Current version'
      },
      {
        date: '2025-09-15T14:30:00Z',
        status: 'Published',
        description: 'Previous version'
      },
      {
        date: '2025-08-01T09:00:00Z',
        status: 'Draft',
        description: 'Earlier draft'
      }
    ]
  },
  {
    id: '6',
    name: 'Food Safety Verification',
    category: 'Food & Agriculture',
    producer: 'Food Standards Authority',
    status: 'Published',
    lastUpdated: '2025-11-20T11:15:00Z',
    description: 'Testing and certification standards for food product safety.',
    declaredOn: '2025-11-20T11:15:00Z',
    evidenceCount: 19,
    versions: [
      {
        date: '2025-11-20T11:15:00Z',
        status: 'Published',
        description: 'Latest update published'
      },
      {
        date: '2025-10-10T09:45:00Z',
        status: 'Published',
        description: 'Previous version'
      }
    ]
  },
  {
    id: '7',
    name: 'Insurance Underwriting Rules',
    category: 'Financial Instruments',
    producer: 'Insurance Regulatory Board',
    status: 'Draft',
    lastUpdated: '2025-11-19T16:40:00Z',
    description: 'Policy underwriting guidelines and risk assessment procedures.',
    declaredOn: '2025-11-19T16:40:00Z',
    evidenceCount: 3,
    versions: [
      {
        date: '2025-11-19T16:40:00Z',
        status: 'Draft',
        description: 'Revised draft'
      },
      {
        date: '2025-11-10T12:00:00Z',
        status: 'Draft',
        description: 'Initial draft'
      }
    ]
  },
  {
    id: '8',
    name: 'Energy Efficiency Standards',
    category: 'Environmental',
    producer: 'Department of Energy',
    status: 'Published',
    lastUpdated: '2025-11-14T09:30:00Z',
    description: 'Minimum efficiency performance standards for appliances and buildings.',
    declaredOn: '2025-11-14T09:30:00Z',
    evidenceCount: 22,
    versions: [
      {
        date: '2025-11-14T09:30:00Z',
        status: 'Published',
        description: 'Published version'
      },
      {
        date: '2025-10-20T15:00:00Z',
        status: 'Submitted',
        description: 'Submitted for approval'
      }
    ]
  }
]

export const categories = [
  'Financial Instruments',
  'Healthcare',
  'Environmental',
  'Food & Agriculture'
]

export const statuses = ['Draft', 'Submitted', 'Published']
