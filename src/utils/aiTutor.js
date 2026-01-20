// AI Tutor - Rule-based conversational AI with Tamil explanations

// Common mistakes made by Tamil speakers
const commonMistakes = {
    // Subject-Verb Agreement
    'i is': {
        correct: 'I am',
        explanation: '"I" எப்போதும் "am" உடன் வரும். "is" பயன்படுத்த வேண்டாம்.',
        rule: 'subject-verb-agreement'
    },
    'he go': {
        correct: 'he goes',
        explanation: 'He/She/It க்கு verb-ல் "s" சேர்க்க வேண்டும்.',
        rule: 'subject-verb-agreement'
    },
    'she go': {
        correct: 'she goes',
        explanation: 'He/She/It க்கு verb-ல் "s" சேர்க்க வேண்டும்.',
        rule: 'subject-verb-agreement'
    },
    'they goes': {
        correct: 'they go',
        explanation: 'They/We/I க்கு verb-ல் "s" சேர்க்க வேண்டாம்.',
        rule: 'subject-verb-agreement'
    },
    'we goes': {
        correct: 'we go',
        explanation: 'They/We/I க்கு verb-ல் "s" சேர்க்க வேண்டாம்.',
        rule: 'subject-verb-agreement'
    },

    // Article usage
    'i am student': {
        correct: 'I am a student',
        explanation: 'தொழில்/அடையாளம் சொல்லும்போது "a/an" பயன்படுத்தவும்.',
        rule: 'articles'
    },
    'he is teacher': {
        correct: 'He is a teacher',
        explanation: 'தொழில்/அடையாளம் சொல்லும்போது "a/an" பயன்படுத்தவும்.',
        rule: 'articles'
    },
    'i have book': {
        correct: 'I have a book',
        explanation: 'ஒரு பொருளைப் பற்றி சொல்லும்போது "a/an" பயன்படுத்தவும்.',
        rule: 'articles'
    },
    'she is engineer': {
        correct: 'She is an engineer',
        explanation: 'உயிரெழுத்தில் (a,e,i,o,u) தொடங்கும் சொல்லுக்கு முன் "an" பயன்படுத்தவும்.',
        rule: 'articles'
    },

    // Tense errors
    'yesterday i go': {
        correct: 'Yesterday I went',
        explanation: 'கடந்த காலத்திற்கு (yesterday, last week) past tense பயன்படுத்தவும்.',
        rule: 'tense'
    },
    'tomorrow i went': {
        correct: 'Tomorrow I will go',
        explanation: 'எதிர்காலத்திற்கு (tomorrow, next week) "will" பயன்படுத்தவும்.',
        rule: 'tense'
    },
    'i am go': {
        correct: 'I am going / I go',
        explanation: '"am/is/are" உடன் "-ing" சேர்க்கவும், அல்லது "am" இல்லாமல் base verb பயன்படுத்தவும்.',
        rule: 'tense'
    },

    // Preposition errors
    'i am in home': {
        correct: 'I am at home',
        explanation: '"home" க்கு முன் "at" பயன்படுத்தவும், "in" அல்ல.',
        rule: 'prepositions'
    },
    'depend on': {
        correct: 'depends on',
        explanation: '"Depend" எப்போதும் "on" உடன் வரும்.',
        rule: 'prepositions'
    },
    'listen me': {
        correct: 'listen to me',
        explanation: '"Listen" க்கு பிறகு "to" வரும்.',
        rule: 'prepositions'
    },

    // Common Tamil-influenced errors
    'i am having': {
        correct: 'I have',
        explanation: 'உடைமைக்கு simple present பயன்படுத்தவும். "I am having" = நான் சாப்பிட்டுக்கொண்டிருக்கிறேன்.',
        rule: 'verb-usage'
    },
    'i am knowing': {
        correct: 'I know',
        explanation: '"Know" என்பது stative verb. "-ing" சேர்க்க வேண்டாம்.',
        rule: 'verb-usage'
    },
    'i am understanding': {
        correct: 'I understand',
        explanation: '"Understand" என்பது stative verb. "-ing" சேர்க்க வேண்டாம்.',
        rule: 'verb-usage'
    },
    'what is your good name': {
        correct: 'What is your name?',
        explanation: 'ஆங்கிலத்தில் "good name" தேவையில்லை. "name" போதும்.',
        rule: 'direct-translation'
    },
    'i will do the needful': {
        correct: 'I will do what is needed / I will take care of it',
        explanation: '"Do the needful" என்பது இந்திய ஆங்கிலம். சர்வதேச ஆங்கிலத்தில் வேறுவிதமாக சொல்லவும்.',
        rule: 'direct-translation'
    }
}

// Grammar rules with Tamil explanations
const grammarRules = {
    'subject-verb-agreement': {
        title: 'Subject-Verb Agreement',
        titleTamil: 'எழுவாய்-வினை பொருத்தம்',
        explanation: `
      எழுவாய்க்கு ஏற்ப வினைச்சொல் மாறும்:
      • I am / I go
      • You are / You go
      • He/She/It is / He/She/It goes (s சேர்க்கவும்)
      • We/They are / We/They go
    `,
        examples: [
            { wrong: 'He go to school', right: 'He goes to school' },
            { wrong: 'They goes home', right: 'They go home' }
        ]
    },
    'articles': {
        title: 'Articles (a, an, the)',
        titleTamil: 'கட்டுரைச் சொற்கள்',
        explanation: `
      தமிழில் இல்லாத "a/an/the" ஆங்கிலத்தில் முக்கியம்:
      • a - ஒரு (consonant முன்): a book, a car
      • an - ஒரு (vowel முன்): an apple, an egg
      • the - அந்த (குறிப்பிட்ட பொருள்): the sun, the book I gave you
    `,
        examples: [
            { wrong: 'I am student', right: 'I am a student' },
            { wrong: 'She ate apple', right: 'She ate an apple' }
        ]
    },
    'tense': {
        title: 'Tense Usage',
        titleTamil: 'காலப் பயன்பாடு',
        explanation: `
      காலத்திற்கு ஏற்ப வினை மாறும்:
      • Present: I go (தினமும்), I am going (இப்போது)
      • Past: I went (நேற்று)
      • Future: I will go (நாளை)
    `,
        examples: [
            { wrong: 'Yesterday I go', right: 'Yesterday I went' },
            { wrong: 'Tomorrow I went', right: 'Tomorrow I will go' }
        ]
    },
    'prepositions': {
        title: 'Prepositions',
        titleTamil: 'இடைச்சொற்கள்',
        explanation: `
      சரியான இடைச்சொல் பயன்படுத்தவும்:
      • at home, at school, at work
      • in the room, in Chennai
      • on the table, on Monday
      • listen to, depend on, wait for
    `,
        examples: [
            { wrong: 'I am in home', right: 'I am at home' },
            { wrong: 'Listen me', right: 'Listen to me' }
        ]
    }
}

// Conversation patterns
const conversationPatterns = {
    greetings: {
        patterns: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'vanakkam', 'வணக்கம்'],
        responses: [
            { text: 'Hello! How can I help you today?', tamil: 'வணக்கம்! இன்று நான் எப்படி உங்களுக்கு உதவ முடியும்?' },
            { text: 'Hi there! Ready to learn English?', tamil: 'வணக்கம்! ஆங்கிலம் கற்க தயாரா?' },
            { text: 'Good to see you! What would you like to practice?', tamil: 'உங்களைப் பார்ப்பதில் மகிழ்ச்சி! என்ன பயிற்சி செய்ய விரும்புகிறீர்கள்?' }
        ]
    },
    help: {
        patterns: ['help', 'what can you do', 'how to use', 'guide', 'உதவி'],
        responses: [
            {
                text: 'I can help you with:\n• Grammar questions\n• Pronunciation practice\n• Vocabulary learning\n• Conversation practice\n\nJust type your question or sentence!',
                tamil: 'நான் உங்களுக்கு உதவ முடியும்:\n• இலக்கண கேள்விகள்\n• உச்சரிப்பு பயிற்சி\n• சொல்வளம் கற்றல்\n• உரையாடல் பயிற்சி\n\nஉங்கள் கேள்வி அல்லது வாக்கியத்தை தட்டச்சு செய்யுங்கள்!'
            }
        ]
    },
    thanks: {
        patterns: ['thank', 'thanks', 'thank you', 'நன்றி'],
        responses: [
            { text: 'You\'re welcome! Keep practicing!', tamil: 'உங்களுக்கு வரவேற்கிறேன்! தொடர்ந்து பயிற்சி செய்யுங்கள்!' },
            { text: 'Happy to help! எப்போதும் உதவ தயாராக இருக்கிறேன்!', tamil: '' }
        ]
    },
    practice: {
        patterns: ['practice', 'let\'s practice', 'i want to practice', 'பயிற்சி'],
        responses: [
            { text: 'Great! Try saying: "Hello, my name is [your name]. I am learning English."', tamil: 'சரி! இதை சொல்லுங்கள்: "Hello, my name is [உங்கள் பெயர்]. I am learning English."' },
            { text: 'Let\'s practice greetings! How would you greet someone in the morning?', tamil: 'வணக்கம் பயிற்சி செய்வோம்! காலையில் யாரையாவது எப்படி வணக்கம் சொல்வீர்கள்?' }
        ]
    },
    encouragement: {
        patterns: ['i can\'t', 'difficult', 'hard', 'confused', 'கஷ்டம்'],
        responses: [
            { text: 'Don\'t worry! Every expert was once a beginner. Keep trying!', tamil: 'கவலைப்படாதீர்கள்! ஒவ்வொரு நிபுணரும் ஒருமுறை தொடக்கநிலையில் இருந்தார். முயற்சி செய்யுங்கள்!' },
            { text: 'Learning takes time. You\'re doing great! சிறிது சிறிதாக கற்போம்!', tamil: '' }
        ]
    }
}

// AI Tutor class
class AITutor {
    constructor() {
        this.conversationHistory = []
    }

    // Analyze user input
    analyze(input) {
        const lowercaseInput = input.toLowerCase().trim()

        // Check for conversation patterns first
        for (const [category, data] of Object.entries(conversationPatterns)) {
            for (const pattern of data.patterns) {
                if (lowercaseInput.includes(pattern)) {
                    const response = data.responses[Math.floor(Math.random() * data.responses.length)]
                    return {
                        type: 'conversation',
                        category,
                        response: response.text,
                        tamilExplanation: response.tamil,
                        hasError: false
                    }
                }
            }
        }

        // Check for grammar errors
        const errors = this.checkGrammar(input)
        if (errors.length > 0) {
            return {
                type: 'correction',
                errors,
                response: this.generateCorrectionResponse(errors),
                tamilExplanation: errors[0].explanation,
                hasError: true
            }
        }

        // Generate a helpful response
        return {
            type: 'feedback',
            response: this.generateFeedback(input),
            tamilExplanation: 'நல்ல முயற்சி! தொடர்ந்து பயிற்சி செய்யுங்கள்.',
            hasError: false
        }
    }

    // Check for common grammar mistakes
    checkGrammar(input) {
        const errors = []
        const lowercaseInput = input.toLowerCase()

        for (const [mistake, correction] of Object.entries(commonMistakes)) {
            if (lowercaseInput.includes(mistake)) {
                errors.push({
                    mistake,
                    ...correction
                })
            }
        }

        return errors
    }

    // Check grammar inline - returns array of error positions for highlighting
    checkGrammarInline(input) {
        const errors = []
        const lowercaseInput = input.toLowerCase()

        for (const [mistake, correction] of Object.entries(commonMistakes)) {
            let startIndex = 0
            let index

            while ((index = lowercaseInput.indexOf(mistake, startIndex)) !== -1) {
                errors.push({
                    start: index,
                    end: index + mistake.length,
                    mistake,
                    correct: correction.correct,
                    explanation: correction.explanation,
                    rule: correction.rule
                })
                startIndex = index + 1
            }
        }

        // Sort by position
        return errors.sort((a, b) => a.start - b.start)
    }

    // Generate correction response
    generateCorrectionResponse(errors) {
        if (errors.length === 0) return ''

        const error = errors[0]
        return `I noticed a small error. Instead of "${error.mistake}", try saying "${error.correct}".`
    }

    // Generate feedback for correct sentences
    generateFeedback(input) {
        const sentences = input.split(/[.!?]+/).filter(s => s.trim().length > 0)

        if (sentences.length === 0) {
            return 'Try typing a complete sentence and I\'ll help you learn!'
        }

        const wordCount = input.split(/\s+/).length

        if (wordCount < 3) {
            return 'Good start! Try making a longer sentence. For example: "I am learning English."'
        }

        if (wordCount < 6) {
            return 'Nice sentence! Can you add more details? Like when, where, or why?'
        }

        return 'Great sentence structure! You\'re making good progress. Keep practicing!'
    }

    // Get grammar rule explanation
    getGrammarRule(ruleId) {
        return grammarRules[ruleId] || null
    }

    // Generate practice suggestions
    suggestPractice(weakAreas = []) {
        const suggestions = []

        if (weakAreas.includes('subject-verb-agreement') || weakAreas.length === 0) {
            suggestions.push({
                type: 'fill-blank',
                question: 'She ___ to school every day.',
                options: ['go', 'goes', 'going'],
                correct: 1,
                explanation: 'He/She/It க்கு "goes" பயன்படுத்தவும்.'
            })
        }

        if (weakAreas.includes('articles') || weakAreas.length === 0) {
            suggestions.push({
                type: 'fill-blank',
                question: 'I am ___ student.',
                options: ['a', 'an', 'the'],
                correct: 0,
                explanation: '"Student" consonant-ல் தொடங்குவதால் "a" பயன்படுத்தவும்.'
            })
        }

        return suggestions
    }

    // Add to conversation history
    addToHistory(role, message) {
        this.conversationHistory.push({
            role,
            message,
            timestamp: new Date().toISOString()
        })

        // Keep only last 20 messages
        if (this.conversationHistory.length > 20) {
            this.conversationHistory.shift()
        }
    }

    // Clear conversation history
    clearHistory() {
        this.conversationHistory = []
    }
}

// Export singleton instance
const aiTutor = new AITutor()
export default aiTutor

// Export for testing
export { AITutor, commonMistakes, grammarRules, conversationPatterns }
