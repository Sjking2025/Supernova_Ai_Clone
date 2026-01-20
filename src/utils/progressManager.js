import { openDB } from 'idb'

const DB_NAME = 'supernova-db'
const DB_VERSION = 1

// Default progress structure
const defaultProgress = {
    level: 1,
    xp: 0,
    streakDays: 0,
    lastActiveDate: null,
    lessonsCompleted: [],
    lessonsInProgress: [],
    vocabularyMastered: [],
    vocabularyLearning: [],
    weakAreas: [],
    strengths: [],
    practiceHistory: [],
    achievements: [],
    settings: {
        speechRate: 0.8,
        showTamilFirst: true,
        darkMode: true,
        notifications: true
    }
}

// Initialize database
async function initDB() {
    return openDB(DB_NAME, DB_VERSION, {
        upgrade(db) {
            // Progress store
            if (!db.objectStoreNames.contains('progress')) {
                db.createObjectStore('progress')
            }
            // Lessons cache store
            if (!db.objectStoreNames.contains('lessons')) {
                db.createObjectStore('lessons', { keyPath: 'id' })
            }
            // Practice history store
            if (!db.objectStoreNames.contains('practiceHistory')) {
                const store = db.createObjectStore('practiceHistory', {
                    keyPath: 'id',
                    autoIncrement: true
                })
                store.createIndex('date', 'date')
            }
        }
    })
}

// Get progress
export async function getProgress() {
    try {
        const db = await initDB()
        const progress = await db.get('progress', 'user')
        return progress || defaultProgress
    } catch (error) {
        console.error('Error getting progress:', error)
        // Fallback to localStorage
        const stored = localStorage.getItem('supernova-progress')
        return stored ? JSON.parse(stored) : defaultProgress
    }
}

// Save progress
export async function saveProgress(progress) {
    try {
        const db = await initDB()
        await db.put('progress', progress, 'user')
        // Backup to localStorage
        localStorage.setItem('supernova-progress', JSON.stringify(progress))
        return true
    } catch (error) {
        console.error('Error saving progress:', error)
        localStorage.setItem('supernova-progress', JSON.stringify(progress))
        return false
    }
}

// Add XP with streak handling
export async function addXP(amount, source = 'lesson') {
    const progress = await getProgress()
    const today = new Date().toDateString()

    // Update streak
    if (progress.lastActiveDate !== today) {
        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)

        if (progress.lastActiveDate === yesterday.toDateString()) {
            // Continue streak
            progress.streakDays += 1
        } else if (progress.lastActiveDate !== null) {
            // Streak broken
            progress.streakDays = 1
        } else {
            // First day
            progress.streakDays = 1
        }
        progress.lastActiveDate = today
    }

    // Add XP
    progress.xp += amount

    // Check for level up (every 100 XP)
    const newLevel = Math.floor(progress.xp / 100) + 1
    const leveledUp = newLevel > progress.level
    progress.level = newLevel

    await saveProgress(progress)

    return {
        progress,
        leveledUp,
        xpGained: amount
    }
}

// Complete a lesson
export async function completeLesson(lessonId, score = 100) {
    const progress = await getProgress()

    // Remove from in-progress
    progress.lessonsInProgress = progress.lessonsInProgress.filter(id => id !== lessonId)

    // Add to completed if not already
    if (!progress.lessonsCompleted.includes(lessonId)) {
        progress.lessonsCompleted.push(lessonId)
    }

    // Calculate XP based on score
    const baseXP = 10
    const bonusXP = Math.floor((score / 100) * 5)
    const totalXP = baseXP + bonusXP

    await saveProgress(progress)
    return addXP(totalXP, 'lesson')
}

// Start a lesson
export async function startLesson(lessonId) {
    const progress = await getProgress()

    if (!progress.lessonsInProgress.includes(lessonId) &&
        !progress.lessonsCompleted.includes(lessonId)) {
        progress.lessonsInProgress.push(lessonId)
        await saveProgress(progress)
    }

    return progress
}

// Master a vocabulary word
export async function masterVocabulary(wordId) {
    const progress = await getProgress()

    // Move from learning to mastered
    progress.vocabularyLearning = progress.vocabularyLearning.filter(id => id !== wordId)

    if (!progress.vocabularyMastered.includes(wordId)) {
        progress.vocabularyMastered.push(wordId)
        await saveProgress(progress)
        return addXP(2, 'vocabulary')
    }

    return { progress, xpGained: 0 }
}

// Add practice session
export async function addPracticeSession(sessionData) {
    try {
        const db = await initDB()
        await db.add('practiceHistory', {
            ...sessionData,
            date: new Date().toISOString()
        })
        return addXP(5, 'practice')
    } catch (error) {
        console.error('Error adding practice session:', error)
        return null
    }
}

// Get practice history
export async function getPracticeHistory(limit = 10) {
    try {
        const db = await initDB()
        const tx = db.transaction('practiceHistory', 'readonly')
        const store = tx.objectStore('practiceHistory')
        const index = store.index('date')

        const history = []
        let cursor = await index.openCursor(null, 'prev')

        while (cursor && history.length < limit) {
            history.push(cursor.value)
            cursor = await cursor.continue()
        }

        return history
    } catch (error) {
        console.error('Error getting practice history:', error)
        return []
    }
}

// Check and award achievements
export async function checkAchievements() {
    const progress = await getProgress()
    const newAchievements = []

    const achievementChecks = {
        'first_lesson': progress.lessonsCompleted.length >= 1,
        'five_lessons': progress.lessonsCompleted.length >= 5,
        'ten_lessons': progress.lessonsCompleted.length >= 10,
        'twenty_lessons': progress.lessonsCompleted.length >= 20,
        'week_streak': progress.streakDays >= 7,
        'month_streak': progress.streakDays >= 30,
        'vocab_master_10': progress.vocabularyMastered.length >= 10,
        'vocab_master_50': progress.vocabularyMastered.length >= 50,
        'vocab_master_100': progress.vocabularyMastered.length >= 100,
        'level_5': progress.level >= 5,
        'level_10': progress.level >= 10
    }

    for (const [id, earned] of Object.entries(achievementChecks)) {
        if (earned && !progress.achievements.includes(id)) {
            progress.achievements.push(id)
            newAchievements.push(id)
        }
    }

    if (newAchievements.length > 0) {
        await saveProgress(progress)
    }

    return newAchievements
}

// Reset progress (for testing)
export async function resetProgress() {
    await saveProgress(defaultProgress)
    return defaultProgress
}

// Export all functions
export default {
    getProgress,
    saveProgress,
    addXP,
    completeLesson,
    startLesson,
    masterVocabulary,
    addPracticeSession,
    getPracticeHistory,
    checkAchievements,
    resetProgress
}
