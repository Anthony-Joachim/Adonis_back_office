import vine from '@vinejs/vine'

// Validateur pour créer une catégorie
export const createCategoryValidator = vine.compile(
  vine.object({
    category: vine
      .string()
      .minLength(2)
      .maxLength(50)
      .regex(/^[a-z0-9_-]+$/)
      .unique(async (query, field) => {
        const category = await query.from('categories').where('category', field).first()
        return !category
      }),
    displayName: vine.string().minLength(2).maxLength(100),
  })
)

// Validateur pour mettre à jour une catégorie
export const updateCategoryValidator = vine.compile(
  vine.object({
    category: vine
      .string()
      .minLength(2)
      .maxLength(50)
      .regex(/^[a-z0-9_-]+$/)
      .optional(),
    displayName: vine.string().minLength(2).maxLength(100).optional(),
  })
)

// Validateur pour créer un groupe
export const createGroupValidator = vine.compile(
  vine.object({
    categoryId: vine.number().positive(),
    title: vine.string().minLength(3).maxLength(100),
    type: vine.string().minLength(2).maxLength(50),
  })
)

// Validateur pour mettre à jour un groupe
export const updateGroupValidator = vine.compile(
  vine.object({
    categoryId: vine.number().positive().optional(),
    title: vine.string().minLength(3).maxLength(100).optional(),
    type: vine.string().minLength(2).maxLength(50).optional(),
  })
)

// Validateur pour créer un lien
export const createLinkValidator = vine.compile(
  vine.object({
    groupId: vine.number().positive(),
    name: vine.string().minLength(2).maxLength(255),
    url: vine.string().url().maxLength(500),
  })
)

// Validateur pour mettre à jour un lien
export const updateLinkValidator = vine.compile(
  vine.object({
    groupId: vine.number().positive().optional(),
    name: vine.string().minLength(2).maxLength(255).optional(),
    url: vine.string().url().maxLength(500).optional(),
  })
)
