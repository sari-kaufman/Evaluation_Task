const { PrismaClient } = require('@prisma/client');
const { joinGame } = require('./game.service');

const prisma = new PrismaClient();

async function main() {
    console.log("Starting the application...");

    try {
        // 1. התחברות למסד הנתונים [cite: 25] (קורה אוטומטית בעת יצירת המופע של Prisma)

        // ניקוי נתונים קודמים כדי שהסקריפט ירוץ חלק בכל פעם 
        // (רשות, אבל מומלץ למניעת שגיאות כפילות בהרצות חוזרות)
        await prisma.gameParticipant.deleteMany();
        await prisma.game.deleteMany();
        await prisma.user.deleteMany();

        // 2. יצירת נתוני דמי: משתמש אחד ומשחק אחד בסטטוס Waiting 
        console.log("Creating dummy data...");
        const user = await prisma.user.create({
            data: {
                name: "Test User"
            }
        });

        const game = await prisma.game.create({
            data: {
                status: 'Waiting'
            }
        });

        console.log(`Created User with ID: ${user.id}`);
        console.log(`Created Game with ID: ${game.id} and status: ${game.status}`);

        // 3. קריאה לפונקציה joinGame שיצרנו בסעיף הקודם 
        console.log("Attempting to join the game...");
        await joinGame(user.id, game.id);

        // 4. הדפסת הודעת הצלחה למסך 
        console.log("Success: User joined game");

    } catch (error) {
        // הדפסת השגיאה אם משהו נכשל בדרך (למשל אם המשתמש כבר רשום) 
        console.error("Error:", error.message);
    } finally {
        // סגירת החיבור למסד הנתונים בסיום
        await prisma.$disconnect();
    }
}

// הפעלת הפונקציה הראשית
main();