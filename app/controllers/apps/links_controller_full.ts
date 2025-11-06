import type { HttpContext } from '@adonisjs/core/http'
import Link from '#models/link'
import { createLinkValidator, updateLinkValidator } from '#validators/apps_validators'

export default class LinksController {
  /**
   * Récupérer tous les liens
   */
  async index({ request, response }: HttpContext) {
    try {
      const page = request.input('page', 1)
      const limit = request.input('limit', 50)

      const links = await Link.query()
        .preload('group', (groupQuery) => {
          groupQuery.preload('category')
        })
        .orderBy('name', 'asc')
        .paginate(page, limit)

      return response.ok(links)
    } catch (error) {
      return response.internalServerError({
        message: 'Error fetching links',
        error: error.message,
      })
    }
  }

  /**
   * Récupérer un lien spécifique
   */
  async show({ params, response }: HttpContext) {
    try {
      const link = await Link.query()
        .where('id', params.id)
        .preload('group', (groupQuery) => {
          groupQuery.preload('category')
        })
        .firstOrFail()

      return response.ok(link)
    } catch (error) {
      return response.notFound({
        message: 'Link not found',
      })
    }
  }

  /**
   * Rechercher des liens par nom
   */
  async search({ request, response }: HttpContext) {
    try {
      const query = request.input('q', '')
      const page = request.input('page', 1)
      const limit = request.input('limit', 20)

      if (!query || query.length < 2) {
        return response.badRequest({
          message: 'Search query must be at least 2 characters',
        })
      }

      const links = await Link.query()
        .where('name', 'ILIKE', `%${query}%`)
        .preload('group', (groupQuery) => {
          groupQuery.preload('category')
        })
        .orderBy('name', 'asc')
        .paginate(page, limit)

      return response.ok(links)
    } catch (error) {
      return response.internalServerError({
        message: 'Error searching links',
        error: error.message,
      })
    }
  }

  /**
   * Récupérer les liens d'un groupe spécifique
   */
  async byGroup({ params, response }: HttpContext) {
    try {
      const links = await Link.query().where('group_id', params.groupId).orderBy('name', 'asc')

      return response.ok(links)
    } catch (error) {
      return response.internalServerError({
        message: 'Error fetching links by group',
        error: error.message,
      })
    }
  }

  /**
   * Créer un nouveau lien (ADMIN ONLY)
   */
  async store({ request, response }: HttpContext) {
    try {
      const payload = await request.validateUsing(createLinkValidator)
      const link = await Link.create(payload)

      // Charger les relations
      await link.load('group', (groupQuery) => {
        groupQuery.preload('category')
      })

      return response.created({
        message: 'Link created successfully',
        data: link,
      })
    } catch (error) {
      if (error.messages) {
        return response.badRequest({
          message: 'Validation failed',
          errors: error.messages,
        })
      }
      return response.internalServerError({
        message: 'Error creating link',
        error: error.message,
      })
    }
  }

  /**
   * Mettre à jour un lien (ADMIN ONLY)
   */
  async update({ params, request, response }: HttpContext) {
    try {
      const link = await Link.findOrFail(params.id)
      const payload = await request.validateUsing(updateLinkValidator)

      link.merge(payload)
      await link.save()

      // Recharger les relations
      await link.load('group', (groupQuery) => {
        groupQuery.preload('category')
      })

      return response.ok({
        message: 'Link updated successfully',
        data: link,
      })
    } catch (error) {
      if (error.messages) {
        return response.badRequest({
          message: 'Validation failed',
          errors: error.messages,
        })
      }
      if (error.code === 'E_ROW_NOT_FOUND') {
        return response.notFound({
          message: 'Link not found',
        })
      }
      return response.internalServerError({
        message: 'Error updating link',
        error: error.message,
      })
    }
  }

  /**
   * Supprimer un lien (ADMIN ONLY)
   */
  async destroy({ params, response }: HttpContext) {
    try {
      const link = await Link.findOrFail(params.id)
      await link.delete()

      return response.ok({
        message: 'Link deleted successfully',
      })
    } catch (error) {
      if (error.code === 'E_ROW_NOT_FOUND') {
        return response.notFound({
          message: 'Link not found',
        })
      }
      return response.internalServerError({
        message: 'Error deleting link',
        error: error.message,
      })
    }
  }
}
