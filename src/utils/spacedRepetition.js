// Spaced Repetition System (SM-2 Algorithm)
// Optimized for vocabulary learning

/**
 * Calculate next review date based on SM-2 algorithm
 * @param {number} quality - Rating 0-4 (0=complete blackout, 4=perfect)
 * @param {number} repetitions - Number of times reviewed successfully
 * @param {number} easeFactor - Ease factor (default 2.5)
 * @param {number} interval - Current interval in days
 * @returns {object} { nextInterval, repetitions, easeFactor, nextReviewDate }
 */
export function calculateNextReview(quality, repetitions = 0, easeFactor = 2.5, interval = 1) {
    let newEaseFactor = easeFactor
    let newRepetitions = repetitions
    let newInterval = interval

    // Quality: 0=Again, 1=Hard, 2=Good, 3=Easy
    // Map to SM-2 scale (0-5)
    const sm2Quality = quality + 1 // Now 1-4

    if (quality < 1) {
        // Failed - reset
        newRepetitions = 0
        newInterval = 1
    } else {
        // Passed
        if (newRepetitions === 0) {
            newInterval = 1
        } else if (newRepetitions === 1) {
            newInterval = 3
        } else {
            newInterval = Math.round(interval * easeFactor)
        }
        newRepetitions += 1
    }

    // Update ease factor
    newEaseFactor = easeFactor + (0.1 - (4 - sm2Quality) * (0.08 + (4 - sm2Quality) * 0.02))

    // Clamp ease factor
    if (newEaseFactor < 1.3) newEaseFactor = 1.3
    if (newEaseFactor > 2.5) newEaseFactor = 2.5

    // Calculate next review date
    const nextReviewDate = new Date()
    nextReviewDate.setDate(nextReviewDate.getDate() + newInterval)

    return {
        nextInterval: newInterval,
        repetitions: newRepetitions,
        easeFactor: newEaseFactor,
        nextReviewDate: nextReviewDate.toISOString()
    }
}

/**
 * Get words due for review
 * @param {object} wordReviews - Object of word review data
 * @returns {array} Array of word IDs due for review
 */
export function getWordsDueForReview(wordReviews) {
    const now = new Date()
    const dueWords = []

    for (const [wordId, data] of Object.entries(wordReviews)) {
        if (!data.nextReviewDate || new Date(data.nextReviewDate) <= now) {
            dueWords.push({
                wordId,
                ...data,
                overdueDays: data.nextReviewDate
                    ? Math.floor((now - new Date(data.nextReviewDate)) / (1000 * 60 * 60 * 24))
                    : 0
            })
        }
    }

    // Sort by overdue (most overdue first)
    return dueWords.sort((a, b) => b.overdueDays - a.overdueDays)
}

/**
 * Initialize a new word for SRS
 * @param {string} wordId - Word ID
 * @returns {object} Initial SRS data
 */
export function initializeWord(wordId) {
    return {
        wordId,
        repetitions: 0,
        easeFactor: 2.5,
        interval: 1,
        nextReviewDate: new Date().toISOString(),
        lastReviewed: null,
        timesReviewed: 0
    }
}

/**
 * Update word after review
 * @param {object} wordData - Current word SRS data
 * @param {number} quality - Rating 0-3 (Again, Hard, Good, Easy)
 * @returns {object} Updated SRS data
 */
export function reviewWord(wordData, quality) {
    const { nextInterval, repetitions, easeFactor, nextReviewDate } = calculateNextReview(
        quality,
        wordData.repetitions,
        wordData.easeFactor,
        wordData.interval
    )

    return {
        ...wordData,
        repetitions,
        easeFactor,
        interval: nextInterval,
        nextReviewDate,
        lastReviewed: new Date().toISOString(),
        timesReviewed: (wordData.timesReviewed || 0) + 1
    }
}

/**
 * Get mastery level for a word
 * @param {object} wordData - Word SRS data
 * @returns {string} Mastery level: 'new', 'learning', 'familiar', 'mastered'
 */
export function getMasteryLevel(wordData) {
    if (!wordData || wordData.repetitions === 0) return 'new'
    if (wordData.repetitions < 3) return 'learning'
    if (wordData.repetitions < 5) return 'familiar'
    return 'mastered'
}

/**
 * Get stats for a word pack
 * @param {array} words - Array of words in pack
 * @param {object} wordReviews - Review data for words
 * @returns {object} Stats { new, learning, familiar, mastered }
 */
export function getPackStats(words, wordReviews) {
    const stats = { new: 0, learning: 0, familiar: 0, mastered: 0 }

    words.forEach(word => {
        const data = wordReviews[word.id]
        const level = getMasteryLevel(data)
        stats[level]++
    })

    return stats
}

export default {
    calculateNextReview,
    getWordsDueForReview,
    initializeWord,
    reviewWord,
    getMasteryLevel,
    getPackStats
}
