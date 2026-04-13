const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * פונקציה לרישום משתמש למשחק
 * @param {number} userId - מזהה המשתמש
 * @param {number} gameId - מזהה המשחק
 */
async function joinGame(userId, gameId) {
    
    // 1. לוודא שהמשחק קיים ושהסטטוס שלו הוא Waiting
    const game = await prisma.game.findUnique({
        where: { id: gameId }
    });

    if (!game) {
        throw new Error(`Game with ID ${gameId} not found.`);
    }

    if (game.status !== 'Waiting') {
        // זריקת שגיאה אם המשחק כבר התחיל (Live) או הסתיים
        throw new Error(`Cannot join game. Game is already ${game.status}.`); 
    }

    // 2. לוודא שהמשתמש עדיין לא רשום למשחק זה
    const existingParticipant = await prisma.gameParticipant.findFirst({
        where: {
            userId: userId,
            gameId: gameId
        }
    });

    if (existingParticipant) {
        // זריקת שגיאה אם המשתמש כבר רשום למשחק
        throw new Error(`User with ID ${userId} is already registered to Game ${gameId}.`);
    }

    // 3. לרשום את המשתמש לטבלת GameParticipant בתפקיד Player
    const newParticipant = await prisma.gameParticipant.create({
        data: {
            userId: userId,
            gameId: gameId,
            role: 'Player'
        }
    });

    return newParticipant;
}

module.exports = {
    joinGame
};