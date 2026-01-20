import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'
import { getLessonById, getNextLesson } from '../data'
import speechHandler from '../utils/speechHandler'

export default function Lesson() {
  const { lessonId } = useParams()
  const navigate = useNavigate()
  const { finishLesson, isLessonCompleted } = useProgress()
  
  const [lesson, setLesson] = useState(null)
  const [currentSection, setCurrentSection] = useState('intro') // intro, vocab, dialogue, practice, complete
  const [currentVocabIndex, setCurrentVocabIndex] = useState(0)
  const [currentPracticeIndex, setCurrentPracticeIndex] = useState(0)
  const [practiceScore, setPracticeScore] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  
  useEffect(() => {
    const lessonData = getLessonById(lessonId)
    if (lessonData) {
      setLesson(lessonData)
    } else {
      navigate('/lessons')
    }
  }, [lessonId, navigate])
  
  if (!lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4 animate-bounce">📚</div>
          <p className="text-slate-400">Loading lesson<span className="loading-dots"></span></p>
        </div>
      </div>
    )
  }
  
  const nextLesson = getNextLesson(lessonId)
  const completed = isLessonCompleted(lessonId)
  
  // Speak text
  const speak = async (text) => {
    setIsSpeaking(true)
    try {
      await speechHandler.speak(text, { rate: 0.8 })
    } catch (error) {
      console.error('Speech error:', error)
    }
    setIsSpeaking(false)
  }
  
  // Handle practice answer
  const handleAnswer = (index) => {
    if (selectedAnswer !== null) return
    
    const practice = lesson.practice[currentPracticeIndex]
    setSelectedAnswer(index)
    setShowExplanation(true)
    
    if (index === practice.correct) {
      setPracticeScore(prev => prev + 1)
    }
  }
  
  // Next practice question
  const nextPractice = () => {
    if (currentPracticeIndex < lesson.practice.length - 1) {
      setCurrentPracticeIndex(prev => prev + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      // Complete lesson
      setCurrentSection('complete')
      if (!completed) {
        const score = Math.round((practiceScore / lesson.practice.length) * 100)
        finishLesson(lessonId, score)
      }
    }
  }
  
  // Section progress
  const sections = ['intro', 'vocab', 'dialogue', 'practice', 'complete']
  const currentSectionIndex = sections.indexOf(currentSection)
  const progress = ((currentSectionIndex + 1) / sections.length) * 100
  
  return (
    <div className="min-h-screen pb-24">
      {/* Progress Bar */}
      <div className="fixed top-14 left-0 right-0 z-40 bg-dark-900/80 backdrop-blur-sm">
        <div className="max-w-lg mx-auto px-4 py-2">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('/lessons')}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="flex-1 h-2 bg-dark-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="text-sm text-slate-400">{currentSectionIndex + 1}/{sections.length}</span>
          </div>
        </div>
      </div>
      
      <div className="pt-12 px-4 max-w-lg mx-auto">
        {/* Introduction Section */}
        {currentSection === 'intro' && (
          <div className="animate-slide-up">
            <div className="text-center mb-8">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary-500/20 to-accent-500/20 flex items-center justify-center text-4xl mx-auto mb-4">
                {lesson.icon}
              </div>
              <h1 className="text-2xl font-bold mb-2">{lesson.title_english}</h1>
              <p className="text-slate-400 tamil text-lg">{lesson.title_tamil}</p>
            </div>
            
            <div className="glass rounded-2xl p-6 mb-6">
              <h2 className="font-semibold mb-3">What you'll learn</h2>
              <p className="text-slate-300 tamil leading-relaxed">
                {lesson.introduction_tamil}
              </p>
            </div>
            
            <div className="glass-light rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <span>⏱️</span>
                  <span className="text-slate-400">~{lesson.estimated_time} minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <span>📝</span>
                  <span className="text-slate-400">{lesson.vocabulary?.length || 0} words</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setCurrentSection('vocab')}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold text-lg btn-glow"
            >
              Start Learning
            </button>
          </div>
        )}
        
        {/* Vocabulary Section */}
        {currentSection === 'vocab' && lesson.vocabulary && (
          <div className="animate-slide-up">
            <div className="text-center mb-6">
              <p className="text-sm text-slate-400 mb-1">Vocabulary</p>
              <p className="text-lg font-semibold">
                Word {currentVocabIndex + 1} of {lesson.vocabulary.length}
              </p>
            </div>
            
            {lesson.vocabulary[currentVocabIndex] && (
              <div className="glass rounded-2xl p-6 mb-6">
                {/* Word Card */}
                <div className="text-center mb-6">
                  <p className="text-4xl font-bold mb-2">
                    {lesson.vocabulary[currentVocabIndex].english}
                  </p>
                  <p className="text-slate-400 text-sm mb-4">
                    /{lesson.vocabulary[currentVocabIndex].pronunciation}/
                  </p>
                  <p className="text-xl tamil text-primary-400">
                    {lesson.vocabulary[currentVocabIndex].tamil}
                  </p>
                </div>
                
                {/* Speak Button */}
                <button
                  onClick={() => speak(lesson.vocabulary[currentVocabIndex].english)}
                  disabled={isSpeaking}
                  className={`w-full py-3 rounded-xl mb-4 flex items-center justify-center gap-2 transition-all ${
                    isSpeaking 
                      ? 'bg-primary-500/20 text-primary-400' 
                      : 'bg-dark-700 hover:bg-dark-600'
                  }`}
                >
                  <span className="text-xl">{isSpeaking ? '🔊' : '🔈'}</span>
                  <span>{isSpeaking ? 'Speaking...' : 'Listen'}</span>
                </button>
                
                {/* Example */}
                <div className="bg-dark-800/50 rounded-xl p-4">
                  <p className="text-sm text-slate-400 mb-1">Example:</p>
                  <p className="mb-1">{lesson.vocabulary[currentVocabIndex].example_english}</p>
                  <p className="text-sm text-slate-400 tamil">
                    {lesson.vocabulary[currentVocabIndex].example_tamil}
                  </p>
                </div>
              </div>
            )}
            
            {/* Navigation */}
            <div className="flex gap-3">
              {currentVocabIndex > 0 && (
                <button
                  onClick={() => setCurrentVocabIndex(prev => prev - 1)}
                  className="flex-1 py-4 rounded-xl glass-light font-medium"
                >
                  Previous
                </button>
              )}
              <button
                onClick={() => {
                  if (currentVocabIndex < lesson.vocabulary.length - 1) {
                    setCurrentVocabIndex(prev => prev + 1)
                  } else {
                    setCurrentSection('dialogue')
                  }
                }}
                className="flex-1 py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold btn-glow"
              >
                {currentVocabIndex < lesson.vocabulary.length - 1 ? 'Next Word' : 'Continue'}
              </button>
            </div>
          </div>
        )}
        
        {/* Dialogue Section */}
        {currentSection === 'dialogue' && lesson.dialogue && (
          <div className="animate-slide-up">
            <div className="text-center mb-6">
              <p className="text-sm text-slate-400 mb-1">Conversation</p>
              <p className="text-lg font-semibold">{lesson.dialogue.scenario_english}</p>
              <p className="text-sm text-slate-400 tamil">{lesson.dialogue.scenario_tamil}</p>
            </div>
            
            <div className="space-y-4 mb-6">
              {lesson.dialogue.exchanges.map((exchange, index) => (
                <div 
                  key={index}
                  className={`glass rounded-xl p-4 ${
                    exchange.speaker === 'You' || exchange.speaker === 'Student'
                      ? 'ml-8 bg-primary-500/10 border border-primary-500/20'
                      : 'mr-8'
                  }`}
                >
                  <p className="text-xs text-slate-500 mb-1">{exchange.speaker}</p>
                  <p className="font-medium mb-1">{exchange.english}</p>
                  <p className="text-sm text-slate-400 tamil">{exchange.tamil}</p>
                  <button
                    onClick={() => speak(exchange.english)}
                    className="mt-2 text-primary-400 text-sm flex items-center gap-1"
                  >
                    <span>🔊</span>
                    <span>Listen</span>
                  </button>
                </div>
              ))}
            </div>
            
            <button
              onClick={() => setCurrentSection('practice')}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold btn-glow"
            >
              Practice Now
            </button>
          </div>
        )}
        
        {/* Practice Section */}
        {currentSection === 'practice' && lesson.practice && lesson.practice[currentPracticeIndex] && (
          <div className="animate-slide-up">
            <div className="text-center mb-6">
              <p className="text-sm text-slate-400 mb-1">Practice</p>
              <p className="text-lg font-semibold">
                Question {currentPracticeIndex + 1} of {lesson.practice.length}
              </p>
            </div>
            
            {lesson.practice[currentPracticeIndex].type === 'multiple_choice' && (
              <div className="glass rounded-2xl p-6 mb-6">
                <p className="text-lg mb-2">{lesson.practice[currentPracticeIndex].question_english}</p>
                <p className="text-slate-400 tamil mb-6">{lesson.practice[currentPracticeIndex].question_tamil}</p>
                
                <div className="space-y-3">
                  {lesson.practice[currentPracticeIndex].options.map((option, index) => (
                    <button
                      key={index}
                      onClick={() => handleAnswer(index)}
                      disabled={selectedAnswer !== null}
                      className={`w-full p-4 rounded-xl text-left transition-all ${
                        selectedAnswer === null
                          ? 'glass-light hover:bg-white/10'
                          : index === lesson.practice[currentPracticeIndex].correct
                            ? 'bg-success-500/20 border border-success-500'
                            : selectedAnswer === index
                              ? 'bg-error-500/20 border border-error-500'
                              : 'glass-light opacity-50'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          selectedAnswer === null
                            ? 'bg-dark-600'
                            : index === lesson.practice[currentPracticeIndex].correct
                              ? 'bg-success-500'
                              : selectedAnswer === index
                                ? 'bg-error-500'
                                : 'bg-dark-600'
                        }`}>
                          {selectedAnswer !== null && index === lesson.practice[currentPracticeIndex].correct
                            ? '✓'
                            : selectedAnswer === index && index !== lesson.practice[currentPracticeIndex].correct
                              ? '✗'
                              : String.fromCharCode(65 + index)}
                        </span>
                        <span>{option}</span>
                      </span>
                    </button>
                  ))}
                </div>
                
                {showExplanation && (
                  <div className={`mt-4 p-4 rounded-xl ${
                    selectedAnswer === lesson.practice[currentPracticeIndex].correct
                      ? 'bg-success-500/10 border border-success-500/30'
                      : 'bg-warning-500/10 border border-warning-500/30'
                  }`}>
                    <p className="font-medium mb-1">
                      {selectedAnswer === lesson.practice[currentPracticeIndex].correct
                        ? '✓ Correct! சரி!'
                        : '✗ Not quite. சரியான பதில்: ' + lesson.practice[currentPracticeIndex].options[lesson.practice[currentPracticeIndex].correct]}
                    </p>
                    <p className="text-sm text-slate-400 tamil">
                      {lesson.practice[currentPracticeIndex].explanation_tamil}
                    </p>
                  </div>
                )}
              </div>
            )}
            
            {lesson.practice[currentPracticeIndex].type === 'fill_blank' && (
              <div className="glass rounded-2xl p-6 mb-6">
                <p className="text-lg mb-2">{lesson.practice[currentPracticeIndex].question_tamil}</p>
                <p className="text-2xl font-medium my-6 text-center">
                  {lesson.practice[currentPracticeIndex].sentence}
                </p>
                {!showExplanation ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Type your answer..."
                      className="w-full p-4 rounded-xl bg-dark-700 border border-dark-600 focus:border-primary-500 focus:outline-none"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          const isCorrect = e.target.value.toLowerCase().trim() === lesson.practice[currentPracticeIndex].answer.toLowerCase()
                          setSelectedAnswer(isCorrect ? 0 : 1)
                          setPracticeScore(prev => isCorrect ? prev + 1 : prev)
                          setShowExplanation(true)
                        }
                      }}
                    />
                    <p className="text-sm text-slate-500 tamil">
                      Hint: {lesson.practice[currentPracticeIndex].hint_tamil}
                    </p>
                  </div>
                ) : (
                  <div className="bg-success-500/10 border border-success-500/30 p-4 rounded-xl">
                    <p className="font-medium">Answer: {lesson.practice[currentPracticeIndex].answer}</p>
                  </div>
                )}
              </div>
            )}
            
            {lesson.practice[currentPracticeIndex].type === 'speaking' && (
              <div className="glass rounded-2xl p-6 mb-6">
                <p className="text-slate-400 tamil mb-4">{lesson.practice[currentPracticeIndex].instruction_tamil}</p>
                <p className="text-2xl font-medium text-center mb-4">
                  "{lesson.practice[currentPracticeIndex].phrase}"
                </p>
                <p className="text-center text-slate-500 text-sm mb-6">
                  /{lesson.practice[currentPracticeIndex].pronunciation_guide}/
                </p>
                <button
                  onClick={() => speak(lesson.practice[currentPracticeIndex].phrase)}
                  className="w-full py-4 rounded-xl glass-light flex items-center justify-center gap-2 mb-4"
                >
                  <span>🔊</span>
                  <span>Listen First</span>
                </button>
                <button
                  onClick={() => {
                    setSelectedAnswer(0)
                    setPracticeScore(prev => prev + 1)
                    setShowExplanation(true)
                  }}
                  className="w-full py-4 rounded-xl bg-primary-500/20 border border-primary-500/30 flex items-center justify-center gap-2"
                >
                  <span>🎤</span>
                  <span>I practiced! (Mark as done)</span>
                </button>
              </div>
            )}
            
            {showExplanation && (
              <button
                onClick={nextPractice}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold btn-glow"
              >
                {currentPracticeIndex < lesson.practice.length - 1 ? 'Next Question' : 'Complete Lesson'}
              </button>
            )}
          </div>
        )}
        
        {/* Complete Section */}
        {currentSection === 'complete' && (
          <div className="animate-bounce-in text-center">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-success-500 to-primary-500 flex items-center justify-center text-5xl mx-auto mb-6">
              🎉
            </div>
            <h1 className="text-3xl font-bold mb-2">Lesson Complete!</h1>
            <p className="text-slate-400 tamil text-lg mb-6">பாடம் முடிந்தது!</p>
            
            <div className="glass rounded-2xl p-6 mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <p className="text-3xl font-bold text-primary-400">
                    {Math.round((practiceScore / (lesson.practice?.length || 1)) * 100)}%
                  </p>
                  <p className="text-sm text-slate-400">Score</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-warning-400">+15</p>
                  <p className="text-sm text-slate-400">XP Earned</p>
                </div>
              </div>
            </div>
            
            {lesson.tips && lesson.tips.length > 0 && (
              <div className="glass-light rounded-xl p-4 mb-6 text-left">
                <p className="font-semibold mb-2">💡 Tips to Remember</p>
                {lesson.tips.map((tip, index) => (
                  <p key={index} className="text-sm text-slate-400 tamil mb-1">
                    • {tip.tamil}
                  </p>
                ))}
              </div>
            )}
            
            <div className="space-y-3">
              {nextLesson && (
                <Link
                  to={`/lesson/${nextLesson.id}`}
                  className="block w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold btn-glow"
                >
                  Next Lesson: {nextLesson.title_english}
                </Link>
              )}
              <Link
                to="/lessons"
                className="block w-full py-4 rounded-xl glass-light font-medium"
              >
                Back to Lessons
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
