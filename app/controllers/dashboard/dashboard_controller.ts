import type { HttpContext } from '@adonisjs/core/http'
import Category from '#models/category'
import Group from '#models/group'
import Link from '#models/link'
import User from '#models/user'
import db from '@adonisjs/lucid/services/db'

export default class DashboardController {
  /**
   * Afficher le dashboard HTML
   */
  async index({ view, auth }: HttpContext) {
    const user = await auth.getUserOrFail()
    const stats = await this.getStats()

    return view.render('dashboard/index', {
      user,
      stats,
    })
  }

  /**
   * Récupérer les statistiques (API)
   */
  async stats({ response }: HttpContext) {
    try {
      const stats = await this.getStats()
      return response.ok(stats)
    } catch (error) {
      return response.internalServerError({
        message: 'Error fetching statistics',
        error: error.message,
      })
    }
  }

  /**
   * Méthode privée pour récupérer les statistiques
   */
  private async getStats() {
    // Compteurs globaux
    const totalCategories = await Category.query().count('* as total')
    const totalGroups = await Group.query().count('* as total')
    const totalLinks = await Link.query().count('* as total')
    const totalUsers = await User.query().count('* as total')

    // Top 5 catégories avec le plus d'applications
    const topCategories = await db
      .from('categories')
      .select('categories.display_name')
      .select(db.raw('COUNT(links.id) as link_count'))
      .leftJoin('groups', 'categories.id', 'groups.category_id')
      .leftJoin('links', 'groups.id', 'links.group_id')
      .groupBy('categories.id', 'categories.display_name')
      .orderBy('link_count', 'desc')
      .limit(5)

    // Répartition par type de groupe
    const groupsByType = await db
      .from('groups')
      .select('type')
      .count('* as count')
      .groupBy('type')
      .orderBy('count', 'desc')

    // Applications récemment ajoutées (top 10)
    const recentLinks = await Link.query()
      .preload('group', (groupQuery) => {
        groupQuery.preload('category')
      })
      .orderBy('created_at', 'desc')
      .limit(10)

    return {
      totals: {
        categories: totalCategories[0].$extras.total,
        groups: totalGroups[0].$extras.total,
        links: totalLinks[0].$extras.total,
        users: totalUsers[0].$extras.total,
      },
      topCategories,
      groupsByType,
      recentLinks,
    }
  }

  /**
   * Récupérer les activités récentes (pour logs futurs)
   */
  async activities({ response }: HttpContext) {
    // TODO: Implémenter un système de logs d'activités
    return response.ok({
      message: 'Activity logs not yet implemented',
      activities: [],
    })
  }
}
