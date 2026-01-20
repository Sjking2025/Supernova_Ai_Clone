import { useState, useEffect, useCallback } from 'react'
import { getProgress, saveProgress, addXP, completeLesson } from '../utils/progressManager'

// Default progress for initial render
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

export function useProgress() {
    const [progress, setProgress] = useState(defaultProgress)
    const [loading, setLoading] = useState(true)
    const [xpAnimation, setXpAnimation] = useState(null)

    // Load progress on mount
    useEffect(() => {
        async function loadProgress() {
            try {
                const data = await getProgress()
                setProgress(data)
            } catch (error) {
                console.error('Error loading progress:', error)
            } finally {
                setLoading(false)
            }
        }
        loadProgress()
    }, [])

    // Earn XP with animation
    const earnXP = useCallback(async (amount, source = 'lesson') => {
        const result = await addXP(amount, source)
        setProgress(result.progress)

        // Trigger animation
        setXpAnimation({ amount, source })
        setTimeout(() => setXpAnimation(null), 1500)

        return result
    }, [])

    // Complete a lesson
    const finishLesson = useCallback(async (lessonId, score = 100) => {
        const result = await completeLesson(lessonId, score)
        setProgress(result.progress)

        // Trigger animation
        setXpAnimation({ amount: result.xpGained, source: 'lesson' })
        setTimeout(() => setXpAnimation(null), 1500)

        return result
    }, [])

    // Update settings
    const updateSettings = useCallback(async (newSettings) => {
        const updated = {
            ...progress,
            settings: { ...progress.settings, ...newSettings }
        }
        await saveProgress(updated)
        setProgress(updated)
    }, [progress])

    // Calculate level progress percentage
    const levelProgress = (progress.xp % 100)

    // Check if lesson is completed
    const isLessonCompleted = useCallback((lessonId) => {
        return progress.lessonsCompleted.includes(lessonId)
    }, [progress.lessonsCompleted])

    // Check if lesson is in progress
    const isLessonInProgress = useCallback((lessonId) => {
        return progress.lessonsInProgress.includes(lessonId)
    }, [progress.lessonsInProgress])

    return {
        progress,
        loading,
        xpAnimation,
        levelProgress,
        earnXP,
        finishLesson,
        updateSettings,
        isLessonCompleted,
        isLessonInProgress
    }
}
