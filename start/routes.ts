/*
|--------------------------------------------------------------------------
| Routes CRUD complètes pour le Back-Office
|--------------------------------------------------------------------------
|
| Routes pour gérer les catégories, groupes et liens d'applications
| - GET: Accessible par tous les utilisateurs authentifiés
| - POST/PUT/DELETE: Réservé aux administrateurs
|
*/

import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'

const CategoriesController = () => import('#controllers/apps/categories_controller')
const GroupsController = () => import('#controllers/apps/groups_controller')
const LinksController = () => import('#controllers/apps/links_controller')

router
  .group(() => {
    router
      .group(() => {
        // ========================================
        // ROUTES CATÉGORIES
        // ========================================
        router
          .group(() => {
            // Routes publiques (authentifiées)
            router.get('/', [CategoriesController, 'index']) // GET toutes
            router.get('/list', [CategoriesController, 'list']) // GET liste simple
            router.get('/:category', [CategoriesController, 'show']) // GET une

            // Routes admin uniquement
            router
              .group(() => {
                router.post('/', [CategoriesController, 'store']) // POST créer
                router.put('/:id', [CategoriesController, 'update']) // PUT modifier
                router.delete('/:id', [CategoriesController, 'destroy']) // DELETE supprimer
              })
              .use(middleware.admin())
          })
          .prefix('categories')

        // ========================================
        // ROUTES GROUPES
        // ========================================
        router
          .group(() => {
            // Routes publiques (authentifiées)
            router.get('/', [GroupsController, 'index']) // GET tous
            router.get('/category/:categoryId', [GroupsController, 'byCategory']) // GET par catégorie
            router.get('/:id', [GroupsController, 'show']) // GET un

            // Routes admin uniquement
            router
              .group(() => {
                router.post('/', [GroupsController, 'store']) // POST créer
                router.put('/:id', [GroupsController, 'update']) // PUT modifier
                router.delete('/:id', [GroupsController, 'destroy']) // DELETE supprimer
              })
              .use(middleware.admin())
          })
          .prefix('groups')

        // ========================================
        // ROUTES LIENS (APPLICATIONS)
        // ========================================
        router
          .group(() => {
            // Routes publiques (authentifiées)
            router.get('/', [LinksController, 'index']) // GET tous (paginés)
            router.get('/search', [LinksController, 'search']) // GET recherche
            router.get('/group/:groupId', [LinksController, 'byGroup']) // GET par groupe
            router.get('/:id', [LinksController, 'show']) // GET un

            // Routes admin uniquement
            router
              .group(() => {
                router.post('/', [LinksController, 'store']) // POST créer
                router.put('/:id', [LinksController, 'update']) // PUT modifier
                router.delete('/:id', [LinksController, 'destroy']) // DELETE supprimer
              })
              .use(middleware.admin())
          })
          .prefix('links')
      })
      .prefix('v1')
      .use(middleware.auth()) // Toutes les routes nécessitent une authentification
  })
  .prefix('api')