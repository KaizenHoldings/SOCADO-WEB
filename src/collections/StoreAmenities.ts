import type { CollectionConfig } from 'payload'

export const StoreAmenities: CollectionConfig = {
  slug: 'store-amenities',
  labels: {
    singular: 'Comodidad personalizada',
    plural: 'Comodidades personalizadas',
  },
  admin: {
    useAsTitle: 'name',
    group: 'Configuraciones',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'name', type: 'text', label: 'Nombre', required: true, unique: true },
    { name: 'icon', type: 'upload', relationTo: 'media', label: 'Icono' },
  ],
}
