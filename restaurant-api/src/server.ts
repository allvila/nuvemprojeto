import Fastify from 'fastify';
import { PrismaClient } from '@prisma/client';
// Importamos a configuração que o Prisma 7 gerou
import prismaConfig from '../prisma.config.js'; 

const fastify = Fastify({ logger: true });

// Passamos a configuração explicitamente para o construtor
const prisma = new PrismaClient(prismaConfig); 

// --- O resto do seu código (rotas health e tables) continua igual ---
fastify.get('/health', async () => {
  return { status: 'Servidor do Restaurante Rodando! 🚀' };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3333, host: '0.0.0.0' });
    console.log('🔥 Sistema Online!');
  } catch (err) {
    process.exit(1);
  }
};

start();