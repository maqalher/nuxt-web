// seed/seed-database.ts
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client'

import { siteReviews } from './site-reviews.seed'
import { products } from './products.seed'
import { users } from './users.seed'
import { productReviews } from './product-reviews.seed';

const prisma = new PrismaClient()

async function seedDatabase() {

    // Purgar bd
    await prisma.productReview.deleteMany()
    await prisma.product.deleteMany()
    await prisma.siteReview.deleteMany()
    await prisma.user.deleteMany()

    // Hash de contraseñas
    const usersWithHashedPassword = users.map((user) => ({
        ...user,
        password: bcrypt.hashSync(user.password, bcrypt.genSaltSync(10)),
    }));


    // Insertar registros

    await prisma.siteReview.createMany({
        data: siteReviews
    })

    const dbProducts = await prisma.product.createMany({
        data: products
    })

    await prisma.user.createMany({
        data: usersWithHashedPassword
    })

    // Obtener los productos (usuarios) para tomar sus ids
    const productsCreated = await prisma.product.findMany()
    const usersCreated = await prisma.user.findMany()

    const productReviewsCreated = productReviews.map((review) => ({
        ...review, 
        productId: productsCreated[Math.floor(Math.random() * products.length)].id,
        userId: usersCreated[Math.floor(Math.random() * users.length)].id,
    }))

    await prisma.productReview.createMany({
        data: productReviewsCreated
    })

    console.log('Database seed successful')
}

seedDatabase()
  .catch(console.error)
  .finally(() => prisma.$disconnect())