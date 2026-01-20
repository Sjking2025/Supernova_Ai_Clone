import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllVocabulary, getAllLessons } from '../data'
import { useProgress } from '../hooks/useProgress'

export default function Exercises() {
  const { earnXP } = useProgress()
  const vocabulary = getAllVocabulary()
  const lessons = getAllLessons()
  
  const [activeExercise, setActiveExercise] = useState(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  
  // Generate random questions
  const generateQuestions = (type, count = 5) => {
    const questions = []
    const shuffledVocab = [...vocabulary].sort(() => Math.random() - 0.5)
    
    for (let i = 0; i < Math.min(count, shuffledVocab.length); i++) {
      const word = shuffledVocab[i]
      
      if (type === 'translate') {
        // Tamil to English translation
        const wrongAnswers = vocabulary
          .filter(w => w.id !== word.id)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(w => w.english)
        
        const options = [...wrongAnswers, word.english].sort(() => Math.random() - 0.5)
        
        questions.push({
          type: 'translate',
          question: word.tamil,
          questionTamil: 'இதை ஆங்கிலத்தில் சொல்லுங்கள்:',
          answer: word.english,
          options
        })
      } else if (type === 'fillblank') {
        // Fill in the blank
        if (word.example_english) {
          const sentence = word.example_english.replace(
            new RegExp(word.english, 'gi'), 
            '___'
          )
          questions.push({
            type: 'fillblank',
            question: sentence,
            questionTamil: 'வெற்றிடத்தை நிரப்புங்கள்:',
            answer: word.english,
            hint: word.tamil
          })
        }
      } else if (type === 'listen') {
        // Listen and identify
        const wrongAnswers = vocabulary
          .filter(w => w.id !== word.id)
          .sort(() => Math.random() - 0.5)
          .slice(0, 3)
          .map(w => w.english)
        
        questions.push({
          type: 'listen',
          question: word.english,
          questionTamil: 'கேட்டு சரியான வார்த்தையை தேர்ந்தெடுங்கள்:',
          answer: word.english,
          options: [...wrongAnswers, word.english].sort(() => Math.random() - 0.5)
        })
      }
    }
    
    return questions.filter(q => q.question)
  }
  
  const [questions, setQuestions] = useState([])
  
  // Start exercise
  const startExercise = (type) => {
    const qs = generateQuestions(type, 5)
    setQuestions(qs)
    setActiveExercise(type)
    setCurrentQuestion(0)
    setScore(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setIsComplete(false)
  }
  
  // Handle answer
  const handleAnswer = (answer) => {
    if (selectedAnswer !== null) return
    
    setSelectedAnswer(answer)
    setShowResult(true)
    
    const isCorrect = answer.toLowerCase() === questions[currentQuestion].answer.toLowerCase()
    if (isCorrect) {
      setScore(prev => prev + 1)
    }
  }
  
  // Next question
  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1)
      setSelectedAnswer(null)
      setShowResult(false)
    } else {
      setIsComplete(true)
      const xp = Math.round((score / questions.length) * 15) + 5
      earnXP(xp, 'exercise')
    }
  }
  
  // Exercise types
  const exerciseTypes = [
    {
      id: 'translate',
      icon: '🔄',
      title: 'Translation',
      titleTamil: 'மொழிபெயர்ப்பு',
      description: 'Translate Tamil words to English'
    },
    {
      id: 'fillblank',
      icon: '✏️',
      title: 'Fill in the Blank',
      titleTamil: 'வெற்றிடம் நிரப்புதல்',
      description: 'Complete sentences with missing words'
    },
    {
      id: 'listen',
      icon: '👂',
      title: 'Listening',
      titleTamil: 'கேட்டல் பயிற்சி',
      description: 'Listen and identify words'
    }
  ]
  
  // Main menu
  if (!activeExercise) {
    return (
      <div className="px-4 py-6 max-w-lg mx-auto animate-fade-in">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">Exercises</h1>
          <p className="text-slate-400 tamil">பயிற்சிகள்</p>
        </div>
        
        <div className="space-y-4">
          {exerciseTypes.map(type => (
            <button
              key={type.id}
              onClick={() => startExercise(type.id)}
              className="w-full glass rounded-xl p-5 text-left card-hover"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center text-2xl">
                  {type.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">{type.title}</h3>
                  <p className="text-sm text-slate-400 tamil">{type.titleTamil}</p>
                  <p className="text-xs text-slate-500 mt-1">{type.description}</p>
                </div>
                <div className="text-slate-500">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </button>
          ))}
        </div>
        
        {/* Quick Links */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold mb-3">More Practice</h2>
          <div className="grid grid-cols-2 gap-3">
            <Link
              to="/roleplay"
              className="glass-light rounded-xl p-4 text-center card-hover"
            >
              <span className="text-2xl block mb-2">🎭</span>
              <span className="text-sm font-medium">Role-Play</span>
            </Link>
            <Link
              to="/practice"
              className="glass-light rounded-xl p-4 text-center card-hover"
            >
              <span className="text-2xl block mb-2">🤖</span>
              <span className="text-sm font-medium">AI Tutor</span>
            </Link>
          </div>
        </div>
      </div>
    )
  }
  
  // Exercise in progress
  if (!isComplete && questions.length > 0) {
    const q = questions[currentQuestion]
    
    return (
      <div className="min-h-screen pb-24">
        {/* Progress */}
        <div className="fixed top-14 left-0 right-0 z-40 bg-dark-900/80 backdrop-blur-sm">
          <div className="max-w-lg mx-auto px-4 py-2">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setActiveExercise(null)}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="flex-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all"
                  style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
                />
              </div>
              <span className="text-sm text-slate-400">{currentQuestion + 1}/{questions.length}</span>
            </div>
          </div>
        </div>
        
        <div className="pt-12 px-4 max-w-lg mx-auto">
          <div className="animate-slide-up">
            <p className="text-sm text-slate-400 text-center mb-2 tamil">{q.questionTamil}</p>
            <p className="text-2xl font-bold text-center mb-8">{q.question}</p>
            
            {q.options ? (
              <div className="space-y-3">
                {q.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswer(option)}
                    disabled={selectedAnswer !== null}
                    className={`w-full p-4 rounded-xl text-left transition-all ${
                      selectedAnswer === null
                        ? 'glass hover:bg-white/10'
                        : option.toLowerCase() === q.answer.toLowerCase()
                          ? 'bg-success-500/20 border border-success-500'
                          : selectedAnswer === option
                            ? 'bg-error-500/20 border border-error-500'
                            : 'glass opacity-50'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            ) : (
              <div>
                <input
                  type="text"
                  placeholder="Type your answer..."
                  className="w-full p-4 rounded-xl bg-dark-700 border border-dark-600 focus:border-primary-500 focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleAnswer(e.target.value)
                    }
                  }}
                  disabled={selectedAnswer !== null}
                />
                {q.hint && (
                  <p className="text-sm text-slate-500 mt-2 tamil">Hint: {q.hint}</p>
                )}
              </div>
            )}
            
            {showResult && (
              <button
                onClick={nextQuestion}
                className="w-full mt-6 py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold btn-glow"
              >
                {currentQuestion < questions.length - 1 ? 'Next' : 'Complete'}
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }
  
  // Complete
  return (
    <div className="px-4 py-6 max-w-lg mx-auto">
      <div className="text-center animate-bounce-in pt-12">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-success-500 to-primary-500 flex items-center justify-center text-5xl mx-auto mb-6">
          🎉
        </div>
        <h1 className="text-3xl font-bold mb-2">Exercise Complete!</h1>
        <p className="text-slate-400 tamil mb-6">பயிற்சி முடிந்தது!</p>
        
        <div className="glass rounded-2xl p-6 mb-6">
          <p className="text-4xl font-bold text-primary-400 mb-1">
            {Math.round((score / questions.length) * 100)}%
          </p>
          <p className="text-slate-400">{score} / {questions.length} correct</p>
        </div>
        
        <div className="space-y-3">
          <button
            onClick={() => startExercise(activeExercise)}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold btn-glow"
          >
            Try Again
          </button>
          <button
            onClick={() => setActiveExercise(null)}
            className="w-full py-4 rounded-xl glass-light font-medium"
          >
            Back to Exercises
          </button>
        </div>
      </div>
    </div>
  )
}
