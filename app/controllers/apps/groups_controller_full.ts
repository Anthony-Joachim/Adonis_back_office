import type { HttpContext } from '@adonisjs/core/http'
import Group from '#models/group'
import { createGroupValidator, updateGroupValidator } from '#validators/apps_validators'

export default class GroupsController {
  /**
   * Récupérer tous les groupes avec leurs liens
   */
  async index({ response }: HttpContext) {
    try {
      const groups = await Group.query()
        .preload('category')
        .preload('links')
        .orderBy('title', 'asc')

      return response.ok(groups)
    } catch (error) {
      return response.internalServerError({
        message: 'Error fetching groups',
        error: error.message,
      })
    }
  }

  /**
   * Récupérer un groupe spécifique
   */
  async show({ params, response }: HttpContext) {
    try {
      const group = await Group.query()
        .where('id', params.id)
        .preload('category')
        .preload('links')
        .firstOrFail()

      return response.ok(group)
    } catch (error) {
      return response.notFound({
        message: 'Group not found',
      })
    }
  }

  /**
   * Récupérer les groupes d'une catégorie spécifique
   */
  async byCategory({ params, response }: HttpContext) {
    try {
      const groups = await Group.query()
        .where('category_id', params.categoryId)
        .preload('links')
        .orderBy('title', 'asc')

      return response.ok(groups)
    } catch (error) {
      return response.internalServerError({
        message: 'Error fetching groups by category',
        error: error.message,
      })
    }
  }

  /**
   * Créer un nouveau groupe (ADMIN ONLY)
   */
  async store({ request, response }: HttpContext) {
    try {
      const payload = await request.validateUsing(createGroupValidator)
      const group = await Group.create(payload)

      // Charger les relations
      await group.load('category')
      await group.load('links')

      return response.created({
        message: 'Group created successfully',
        data: group,
      })
    } catch (error) {
      if (error.messages) {
        return response.badRequest({
          message: 'Validation failed',
          errors: error.messages,
        })
      }
      return response.internalServerError({
        message: 'Error creating group',
        error: error.message,
      })
    }
  }

  /**
   * Mettre à jour un groupe (ADMIN ONLY)
   */
  async update({ params, request, response }: HttpContext) {
    try {
      const group = await Group.findOrFail(params.id)
      const payload = await request.validateUsing(updateGroupValidator)

      group.merge(payload)
      await group.save()

      // Recharger les relations
      await group.load('category')
      await group.load('links')

      return response.ok({
        message: 'Group updated successfully',
        data: group,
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
          message: 'Group not found',
        })
      }
      return response.internalServerError({
        message: 'Error updating group',
        error: error.message,
      })
    }
  }

  /**
   * Supprimer un groupe (ADMIN ONLY)
   */
  async destroy({ params, response }: HttpContext) {
    try {
      const group = await Group.findOrFail(params.id)
      await group.delete()

      return response.ok({
        message: 'Group deleted successfully',
      })
    } catch (error) {
      if (error.code === 'E_ROW_NOT_FOUND') {
        return response.notFound({
          message: 'Group not found',
        })
      }
      return response.internalServerError({
        message: 'Error deleting group',
        error: error.message,
      })
    }
  }
}
