export interface DownloadCategory {
    id: string
    title: string
}

export const downloadCategories: DownloadCategory[] = [
    { id: 'c1', title: 'Intertek Reports' },
    { id: 'c2', title: 'Appraisal Certificates' },
    { id: 'c3', title: 'Installation Guides' },
    { id: 'c4', title: 'QA Plans' },
    { id: 'c5', title: 'Other Documents (BPIR Disclosures)' },
]