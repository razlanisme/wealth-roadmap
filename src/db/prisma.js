require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

let prisma;

if (process.env.NODE_ENV === 'production') {
  prisma = new PrismaClient();
} else {
  if (!global.prisma) {
    global.prisma = new PrismaClient({
      log: process.env.DEBUG ? ['query', 'info', 'warn', 'error'] : ['warn', 'error'],
    });
  }
  prisma = global.prisma;
}

module.exports = prisma;
