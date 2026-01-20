// Web Speech API Handler for Text-to-Speech and Speech Recognition

class SpeechHandler {
    constructor() {
        this.synth = window.speechSynthesis
        this.recognition = null
        this.isListening = false
        this.voices = []

        // Load voices
        this.loadVoices()
        if (this.synth.onvoiceschanged !== undefined) {
            this.synth.onvoiceschanged = () => this.loadVoices()
        }
    }

    loadVoices() {
        this.voices = this.synth.getVoices()
    }

    // Get English voices (prefer Indian English)
    getEnglishVoice() {
        // Priority order for voices
        const preferences = [
            'en-IN', // Indian English
            'en-GB', // British English
            'en-US', // American English
            'en'     // Any English
        ]

        for (const lang of preferences) {
            const voice = this.voices.find(v => v.lang.startsWith(lang))
            if (voice) return voice
        }

        return this.voices[0] // Fallback to any available voice
    }

    // Text-to-Speech
    speak(text, options = {}) {
        return new Promise((resolve, reject) => {
            if (!this.synth) {
                reject(new Error('Speech synthesis not supported'))
                return
            }

            // Cancel any ongoing speech
            this.synth.cancel()

            const utterance = new SpeechSynthesisUtterance(text)

            // Apply options
            utterance.rate = options.rate || 0.8 // Slower for learners
            utterance.pitch = options.pitch || 1
            utterance.volume = options.volume || 1
            utterance.voice = options.voice || this.getEnglishVoice()
            utterance.lang = options.lang || 'en-US'

            utterance.onend = () => resolve()
            utterance.onerror = (event) => reject(event.error)

            this.synth.speak(utterance)
        })
    }

    // Speak slowly with emphasis (for learning)
    speakSlowly(text, options = {}) {
        return this.speak(text, { ...options, rate: 0.6 })
    }

    // Speak word by word
    async speakWordByWord(text, delayMs = 500) {
        const words = text.split(' ')
        for (const word of words) {
            await this.speak(word, { rate: 0.7 })
            await new Promise(resolve => setTimeout(resolve, delayMs))
        }
    }

    // Stop speaking
    stop() {
        if (this.synth) {
            this.synth.cancel()
        }
    }

    // Check if speaking
    isSpeaking() {
        return this.synth?.speaking || false
    }

    // Speech Recognition
    initRecognition() {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition

        if (!SpeechRecognition) {
            console.warn('Speech recognition not supported')
            return null
        }

        this.recognition = new SpeechRecognition()
        this.recognition.continuous = false
        this.recognition.interimResults = true
        this.recognition.lang = 'en-US'
        this.recognition.maxAlternatives = 3

        return this.recognition
    }

    // Listen for speech
    listen(options = {}) {
        return new Promise((resolve, reject) => {
            if (!this.recognition) {
                this.initRecognition()
            }

            if (!this.recognition) {
                reject(new Error('Speech recognition not supported'))
                return
            }

            if (this.isListening) {
                reject(new Error('Already listening'))
                return
            }

            this.isListening = true
            let finalTranscript = ''
            let interimTranscript = ''

            // Apply options
            this.recognition.lang = options.lang || 'en-US'

            this.recognition.onstart = () => {
                if (options.onStart) options.onStart()
            }

            this.recognition.onresult = (event) => {
                interimTranscript = ''

                for (let i = event.resultIndex; i < event.results.length; i++) {
                    const transcript = event.results[i][0].transcript

                    if (event.results[i].isFinal) {
                        finalTranscript += transcript
                    } else {
                        interimTranscript += transcript
                    }
                }

                if (options.onInterim) {
                    options.onInterim(interimTranscript)
                }
            }

            this.recognition.onend = () => {
                this.isListening = false
                resolve({
                    transcript: finalTranscript.trim(),
                    confidence: 1 // Note: actual confidence available in result
                })
            }

            this.recognition.onerror = (event) => {
                this.isListening = false
                if (event.error === 'no-speech') {
                    resolve({ transcript: '', confidence: 0 })
                } else {
                    reject(new Error(event.error))
                }
            }

            this.recognition.start()

            // Auto-stop after timeout
            if (options.timeout) {
                setTimeout(() => {
                    if (this.isListening) {
                        this.stopListening()
                    }
                }, options.timeout)
            }
        })
    }

    // Stop listening
    stopListening() {
        if (this.recognition && this.isListening) {
            this.recognition.stop()
            this.isListening = false
        }
    }

    // Compare pronunciation (simple word matching)
    comparePronunciation(spoken, target) {
        const spokenWords = spoken.toLowerCase().trim().split(/\s+/)
        const targetWords = target.toLowerCase().trim().split(/\s+/)

        let matches = 0
        let total = targetWords.length

        for (let i = 0; i < targetWords.length; i++) {
            if (spokenWords[i] === targetWords[i]) {
                matches++
            } else if (spokenWords[i] && this.isSimilar(spokenWords[i], targetWords[i])) {
                matches += 0.5 // Partial credit for similar words
            }
        }

        const accuracy = Math.round((matches / total) * 100)

        return {
            accuracy,
            spokenWords,
            targetWords,
            feedback: this.generateFeedback(accuracy)
        }
    }

    // Check if words are similar (basic Levenshtein-like check)
    isSimilar(word1, word2) {
        if (Math.abs(word1.length - word2.length) > 2) return false

        let matches = 0
        const longer = word1.length > word2.length ? word1 : word2
        const shorter = word1.length > word2.length ? word2 : word1

        for (let i = 0; i < shorter.length; i++) {
            if (longer.includes(shorter[i])) matches++
        }

        return matches / shorter.length > 0.6
    }

    // Generate feedback based on accuracy
    generateFeedback(accuracy) {
        if (accuracy >= 90) {
            return {
                message: 'Excellent! சிறப்பு!',
                emoji: '🌟',
                encouragement: 'Your pronunciation is perfect!'
            }
        } else if (accuracy >= 70) {
            return {
                message: 'Good job! நன்று!',
                emoji: '👍',
                encouragement: 'Keep practicing, you\'re doing great!'
            }
        } else if (accuracy >= 50) {
            return {
                message: 'Getting there! முயற்சி செய்யுங்கள்!',
                emoji: '💪',
                encouragement: 'Listen carefully and try again.'
            }
        } else {
            return {
                message: 'Keep trying! மீண்டும் முயற்சி செய்யுங்கள்!',
                emoji: '🎯',
                encouragement: 'Click the speaker to hear it again, then try.'
            }
        }
    }

    // Check if speech is supported
    static isSupported() {
        return {
            synthesis: 'speechSynthesis' in window,
            recognition: 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window
        }
    }
}

// Export singleton instance
const speechHandler = new SpeechHandler()
export default speechHandler

// Export class for testing
export { SpeechHandler }
