import type { HttpContext } from '@adonisjs/core/http'
import Category from '#models/category'
import {
  createCategoryValidator,
  updateCategoryValidator,
} from '#validators/apps_validators'

export default class CategoriesController {
  /**
   * Récupérer toutes les catégories avec leurs groupes et liens
   */
  async index({ response }: HttpContext) {
    try {
      const categories = await Category.query()
        .preload('groups', (groupQuery) => {
          groupQuery.preload('links')
        })
        .orderBy('display_name', 'asc')

      return response.ok(categories)
    } catch (error) {
      return response.internalServerError({
        message: 'Error fetching categories',
        error: error.message,
      })
    }
  }

  /**
   * Récupérer une catégorie spécifique par son slug
   */
  async show({ params, response }: HttpContext) {
    try {
      const category = await Category.query()
        .where('category', params.category)
        .preload('groups', (groupQuery) => {
          groupQuery.preload('links')
        })
        .firstOrFail()

      return response.ok(category)
    } catch (error) {
      return response.notFound({
        message: 'Category not found',
      })
    }
  }

  /**
   * Récupérer uniquement la liste des catégories (sans relations)
   */
  async list({ response }: HttpContext) {
    try {
      const categories = await Category.query()
        .select('id', 'category', 'display_name')
        .orderBy('display_name', 'asc')

      return response.ok(categories)
    } catch (error) {
      return response.internalServerError({
        message: 'Error fetching categories list',
        error: error.message,
      })
    }
  }

  /**
   * Créer une nouvelle catégorie (ADMIN ONLY)
   */
  async store({ request, response }: HttpContext) {
    try {
      const payload = await request.validateUsing(createCategoryValidator)
      const category = await Category.create(payload)

      return response.created({
        message: 'Category created successfully',
        data: category,
      })
    } catch (error) {
      if (error.messages) {
        return response.badRequest({
          message: 'Validation failed',
          errors: error.messages,
        })
      }
      return response.internalServerError({
        message: 'Error creating category',
        error: error.message,
      })
    }
  }

  /**
   * Mettre à jour une catégorie (ADMIN ONLY)
   */
  async update({ params, request, response }: HttpContext) {
    try {
      const category = await Category.findOrFail(params.id)
      const payload = await request.validateUsing(updateCategoryValidator)

      category.merge(payload)
      await category.save()

      return response.ok({
        message: 'Category updated successfully',
        data: category,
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
          message: 'Category not found',
        })
      }
      return response.internalServerError({
        message: 'Error updating category',
        error: error.message,
      })
    }
  }

  /**
   * Supprimer une catégorie (ADMIN ONLY)
   */
  async destroy({ params, response }: HttpContext) {
    try {
      const category = await Category.findOrFail(params.id)
      await category.delete()

      return response.ok({
        message: 'Category deleted successfully',
      })
    } catch (error) {
      if (error.code === 'E_ROW_NOT_FOUND') {
        return response.notFound({
          message: 'Category not found',
        })
      }
      return response.internalServerError({
        message: 'Error deleting category',
        error: error.message,
      })
    }
  }
}
