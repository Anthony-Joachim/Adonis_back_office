import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

/**
 * Middleware pour vérifier que l'utilisateur est un administrateur
 */
export default class AdminMiddleware {
  async handle({ auth, response }: HttpContext, next: NextFn) {
    try {
      // Récupérer l'utilisateur authentifié
      const user = await auth.getUserOrFail()

      // Vérifier si l'utilisateur a le rôle admin
      if (user.role !== 'admin') {
        return response.forbidden({
          message: 'Access denied. Administrator privileges required.',
        })
      }

      // L'utilisateur est admin, continuer
      return next()
    } catch (error) {
      return response.unauthorized({
        message: 'You must be logged in to access this resource',
      })
    }
  }
}