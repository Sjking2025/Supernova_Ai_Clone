// Lesson data loader and index

import beginnerLessons from './lessons/beginner.json'
import beginnerLessons2 from './lessons/beginner2.json'
import beginnerLessons3 from './lessons/beginner3.json'
import beginnerLessons4 from './lessons/beginner4.json'

// All lessons combined
export const allLessons = [
    ...beginnerLessons,
    ...beginnerLessons2,
    ...beginnerLessons3,
    ...beginnerLessons4
    // Add intermediate and advanced lessons here later
]


// Get all lessons
export function getAllLessons() {
    return allLessons
}

// Get lessons by level
export function getLessonsByLevel(level) {
    return allLessons.filter(lesson => lesson.level === level)
}

// Get lessons by category
export function getLessonsByCategory(category) {
    return allLessons.filter(lesson => lesson.category === category)
}

// Get a single lesson by ID
export function getLessonById(lessonId) {
    return allLessons.find(lesson => lesson.id === lessonId)
}

// Get next lesson
export function getNextLesson(currentLessonId) {
    const currentIndex = allLessons.findIndex(lesson => lesson.id === currentLessonId)
    if (currentIndex === -1 || currentIndex >= allLessons.length - 1) {
        return null
    }
    return allLessons[currentIndex + 1]
}

// Get previous lesson
export function getPreviousLesson(currentLessonId) {
    const currentIndex = allLessons.findIndex(lesson => lesson.id === currentLessonId)
    if (currentIndex <= 0) {
        return null
    }
    return allLessons[currentIndex - 1]
}

// Get lesson categories
export function getCategories() {
    const categories = [...new Set(allLessons.map(lesson => lesson.category))]

    const categoryInfo = {
        greetings: { icon: '👋', label: 'Greetings', labelTamil: 'வணக்கங்கள்' },
        introduction: { icon: '🙋', label: 'Introduction', labelTamil: 'அறிமுகம்' },
        numbers: { icon: '🔢', label: 'Numbers', labelTamil: 'எண்கள்' },
        daily: { icon: '☀️', label: 'Daily Life', labelTamil: 'தினசரி வாழ்க்கை' },
        family: { icon: '👨‍👩‍👧‍👦', label: 'Family', labelTamil: 'குடும்பம்' },
        objects: { icon: '📦', label: 'Objects', labelTamil: 'பொருட்கள்' },
        colors: { icon: '🎨', label: 'Colors', labelTamil: 'நிறங்கள்' },
        grammar: { icon: '📖', label: 'Grammar', labelTamil: 'இலக்கணம்' },
        questions: { icon: '❓', label: 'Questions', labelTamil: 'கேள்விகள்' }
    }

    return categories.map(cat => ({
        id: cat,
        ...categoryInfo[cat],
        lessonCount: allLessons.filter(l => l.category === cat).length
    }))
}

// Get all vocabulary words
export function getAllVocabulary() {
    const words = []
    allLessons.forEach(lesson => {
        if (lesson.vocabulary) {
            lesson.vocabulary.forEach(word => {
                words.push({
                    ...word,
                    lessonId: lesson.id,
                    category: lesson.category
                })
            })
        }
    })
    return words
}

// Search vocabulary
export function searchVocabulary(query) {
    const lowerQuery = query.toLowerCase()
    return getAllVocabulary().filter(word =>
        word.english.toLowerCase().includes(lowerQuery) ||
        word.tamil.includes(query) ||
        (word.example_english && word.example_english.toLowerCase().includes(lowerQuery))
    )
}

// Get lesson stats
export function getLessonStats() {
    return {
        total: allLessons.length,
        byLevel: {
            beginner: getLessonsByLevel('beginner').length,
            intermediate: getLessonsByLevel('intermediate').length,
            advanced: getLessonsByLevel('advanced').length
        },
        totalVocabulary: getAllVocabulary().length,
        categories: getCategories().length
    }
}

export default {
    getAllLessons,
    getLessonsByLevel,
    getLessonsByCategory,
    getLessonById,
    getNextLesson,
    getPreviousLesson,
    getCategories,
    getAllVocabulary,
    searchVocabulary,
    getLessonStats
}
