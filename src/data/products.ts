export interface Product {
    id: string
    name: string
    category: string
    description: string
    imageUrl: string
}

export const categories: string[] = [
    'Board Products',
    'Films & Wraps',
    'Timber & Posts',
]

export const products: Product[] = [
    {
        id: 'p-001',
        name: 'Premier Plywood',
        category: 'Board Products',
        description: 'High-quality building material compliant with NZ standards.',
        imageUrl:
            'https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: 'p-002',
        name: 'Premier Gypsum Board',
        category: 'Board Products',
        description: 'High-quality building material compliant with NZ standards.',
        imageUrl:
            'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: 'p-003',
        name: 'Premier Fiber Cement Board',
        category: 'Board Products',
        description: 'High-quality building material compliant with NZ standards.',
        imageUrl:
            'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: 'p-004',
        name: 'Premier Non-Structural Formply',
        category: 'Board Products',
        description: 'High-quality building material compliant with NZ standards.',
        imageUrl:
            'https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: 'p-005',
        name: 'Builders Polythene Film, Frame & Truss Wrap',
        category: 'Films & Wraps',
        description: 'High-quality building material compliant with NZ standards.',
        imageUrl:
            'https://images.unsplash.com/photo-1541888086925-920a0b41461d?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: 'p-006',
        name: 'Premier Y-Posts and Caps',
        category: 'Timber & Posts',
        description: 'High-quality building material compliant with NZ standards.',
        imageUrl:
            'https://images.unsplash.com/photo-1584820927498-cafe4c148a0e?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: 'p-007',
        name: 'Premier H4 Timber',
        category: 'Timber & Posts',
        description: 'High-quality building material compliant with NZ standards.',
        imageUrl:
            'https://images.unsplash.com/photo-1577415124269-fc1140a69e91?auto=format&fit=crop&q=80&w=800',
    },
    {
        id: 'p-008',
        name: 'Premier Wooden Stakes / Pegs',
        category: 'Timber & Posts',
        description: 'High-quality building material compliant with NZ standards.',
        imageUrl:
            'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=800',
    },
]