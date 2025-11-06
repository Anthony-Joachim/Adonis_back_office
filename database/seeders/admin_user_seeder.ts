import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'

export default class extends BaseSeeder {
  async run() {
    // Créer un utilisateur admin par défaut
    await User.firstOrCreate(
      {
        email: 'admin@example.com',
      },
      {
        email: 'admin@example.com',
        password: 'Admin123!', // Sera hashé automatiquement par le modèle
        fullName: 'Administrateur',
        role: 'admin',
        provider: 'email',
        providerId: '',
        is_activated: true,
      }
    )

    // Créer un utilisateur normal pour tester
    await User.firstOrCreate(
      {
        email: 'user@example.com',
      },
      {
        email: 'user@example.com',
        password: 'User123!', // Sera hashé automatiquement par le modèle
        fullName: 'Utilisateur Normal',
        role: 'user',
        provider: 'email',
        providerId: '',
        is_activated: true,
      }
    )

    console.log('✅ Users seeded successfully!')
    console.log('📧 Admin: admin@example.com / Admin123!')
    console.log('📧 User: user@example.com / User123!')
  }
}
