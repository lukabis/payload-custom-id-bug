import type { CollectionConfig } from 'payload';

export const Posts: CollectionConfig = {
  slug: 'posts',
  admin: {
    useAsTitle: 'title',
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'id',
          required: true,
          type: 'text',
        },
        {
          name: 'title',
          type: 'text',
          required: true,
        },
      ],
    },
  ],
};
