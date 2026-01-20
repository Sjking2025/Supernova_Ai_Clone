import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useProgress } from '../hooks/useProgress'
import { reviewWord, initializeWord, getMasteryLevel, getWordsDueForReview } from '../utils/spacedRepetition'
import speechHandler from '../utils/speechHandler'

// Import word packs
import officePack from '../data/wordpacks/office.json'
import hospitalPack from '../data/wordpacks/hospital.json'
import shoppingPack from '../data/wordpacks/shopping.json'
import travelPack from '../data/wordpacks/travel.json'

const wordPacks = { 
  office: officePack, 
  hospital: hospitalPack, 
  shopping: shoppingPack, 
  travel: travelPack 
}

export default function WordPackLearn() {
  const { packId } = useParams()
  const navigate = useNavigate()
  const { progress, updateProgress } = useProgress()
  
  const [pack, setPack] = useState(null)
  const [mode, setMode] = useState('menu') // menu, learn, review, complete
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [sessionWords, setSessionWords] = useState([])
  const [sessionScore, setSessionScore] = useState({ correct: 0, total: 0 })
  const [isSpeaking, setIsSpeaking] = useState(false)
  
  useEffect(() => {
    const foundPack = wordPacks[packId]
    if (foundPack) {
      setPack(foundPack)
    } else {
      navigate('/wordpacks')
    }
  }, [packId, navigate])
  
  if (!pack) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-4xl animate-bounce">📚</div>
      </div>
    )
  }
  
  const wordReviews = progress.wordReviews || {}
  
  // Get new words (not yet learned)
  const getNewWords = () => {
    return pack.words.filter(w => !wordReviews[w.id])
  }
  
  // Get words due for review
  const getDueWords = () => {
    const dueIds = getWordsDueForReview(wordReviews).map(w => w.wordId)
    return pack.words.filter(w => dueIds.includes(w.id))
  }
  
  // Start learning new words
  const startLearn = () => {
    const newWords = getNewWords().slice(0, 10) // Learn 10 at a time
    if (newWords.length === 0) {
      // All learned, suggest review
      return
    }
    setSessionWords(newWords)
    setCurrentIndex(0)
    setShowAnswer(false)
    setSessionScore({ correct: 0, total: 0 })
    setMode('learn')
  }
  
  // Start review session
  const startReview = () => {
    const dueWords = getDueWords().slice(0, 20) // Review 20 max
    if (dueWords.length === 0) return
    setSessionWords(dueWords)
    setCurrentIndex(0)
    setShowAnswer(false)
    setSessionScore({ correct: 0, total: 0 })
    setMode('review')
  }
  
  // Speak word
  const speak = async (text) => {
    setIsSpeaking(true)
    try {
      await speechHandler.speak(text, { rate: 0.7 })
    } catch (error) {
      console.error('Speech error:', error)
    }
    setIsSpeaking(false)
  }
  
  // Rate word (SRS)
  const rateWord = async (quality) => {
    const word = sessionWords[currentIndex]
    
    // Get or initialize word data
    let wordData = wordReviews[word.id] || initializeWord(word.id)
    
    // Update with SRS
    wordData = reviewWord(wordData, quality)
    
    // Save to progress
    const newWordReviews = { ...wordReviews, [word.id]: wordData }
    await updateProgress({ wordReviews: newWordReviews })
    
    // Update score
    if (quality >= 2) {
      setSessionScore(prev => ({ ...prev, correct: prev.correct + 1, total: prev.total + 1 }))
    } else {
      setSessionScore(prev => ({ ...prev, total: prev.total + 1 }))
    }
    
    // Next word or complete
    if (currentIndex < sessionWords.length - 1) {
      setCurrentIndex(prev => prev + 1)
      setShowAnswer(false)
    } else {
      setMode('complete')
    }
  }
  
  const currentWord = sessionWords[currentIndex]
  const newWordsCount = getNewWords().length
  const dueWordsCount = getDueWords().length
  
  // Menu
  if (mode === 'menu') {
    return (
      <div className="px-4 py-6 max-w-lg mx-auto animate-fade-in">
        {/* Back */}
        <button
          onClick={() => navigate('/wordpacks')}
          className="flex items-center gap-2 text-slate-400 mb-6"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </button>
        
        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-5xl block mb-3">{pack.icon}</span>
          <h1 className="text-2xl font-bold">{pack.name}</h1>
          <p className="text-slate-400 tamil">{pack.nameTamil}</p>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-8">
          <div className="glass-light rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-slate-300">{pack.words.length}</p>
            <p className="text-xs text-slate-500">Total</p>
          </div>
          <div className="glass-light rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-primary-400">{newWordsCount}</p>
            <p className="text-xs text-slate-500">New</p>
          </div>
          <div className="glass-light rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-warning-400">{dueWordsCount}</p>
            <p className="text-xs text-slate-500">To Review</p>
          </div>
        </div>
        
        {/* Actions */}
        <div className="space-y-4">
          {newWordsCount > 0 && (
            <button
              onClick={startLearn}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold btn-glow"
            >
              <span className="mr-2">📖</span>
              Learn New Words ({Math.min(newWordsCount, 10)})
            </button>
          )}
          
          {dueWordsCount > 0 && (
            <button
              onClick={startReview}
              className="w-full py-4 rounded-xl glass border border-warning-500/50 font-semibold"
            >
              <span className="mr-2">🔄</span>
              Review Due Words ({dueWordsCount})
            </button>
          )}
          
          {newWordsCount === 0 && dueWordsCount === 0 && (
            <div className="text-center py-8">
              <span className="text-5xl block mb-3">🎉</span>
              <p className="text-lg font-semibold">All caught up!</p>
              <p className="text-slate-400 tamil">எல்லா சொற்களும் திறம்பட கற்றுவிட்டீர்கள்!</p>
              <p className="text-sm text-slate-500 mt-2">Come back later for reviews</p>
            </div>
          )}
        </div>
        
        {/* Category Filter */}
        <div className="mt-8">
          <h2 className="font-semibold mb-3">Categories</h2>
          <div className="flex flex-wrap gap-2">
            {pack.categories?.map(cat => (
              <span
                key={cat}
                className="px-3 py-1 rounded-full text-sm glass-light capitalize"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </div>
    )
  }
  
  // Learn or Review mode
  if ((mode === 'learn' || mode === 'review') && currentWord) {
    const mastery = getMasteryLevel(wordReviews[currentWord.id])
    
    return (
      <div className="min-h-screen pb-24">
        {/* Progress */}
        <div className="fixed top-14 left-0 right-0 z-40 bg-dark-900/80 backdrop-blur-sm">
          <div className="max-w-lg mx-auto px-4 py-2">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setMode('menu')}
                className="p-2 hover:bg-white/10 rounded-lg"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <div className="flex-1 h-2 bg-dark-700 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary-500 to-accent-500 transition-all"
                  style={{ width: `${((currentIndex + 1) / sessionWords.length) * 100}%` }}
                />
              </div>
              <span className="text-sm text-slate-400">{currentIndex + 1}/{sessionWords.length}</span>
            </div>
          </div>
        </div>
        
        <div className="pt-16 px-4 max-w-lg mx-auto">
          {/* Flashcard */}
          <div className="glass rounded-2xl p-8 text-center animate-slide-up">
            {/* Mastery Badge */}
            <div className="flex justify-center mb-4">
              <span className={`px-3 py-1 rounded-full text-xs ${
                mastery === 'new' ? 'bg-slate-700 text-slate-400' :
                mastery === 'learning' ? 'bg-warning-500/20 text-warning-400' :
                mastery === 'familiar' ? 'bg-primary-500/20 text-primary-400' :
                'bg-success-500/20 text-success-400'
              }`}>
                {mastery}
              </span>
            </div>
            
            {/* Word */}
            <h2 className="text-4xl font-bold mb-2">{currentWord.word}</h2>
            <p className="text-slate-500 mb-4">{currentWord.pronunciation}</p>
            
            {/* Listen Button */}
            <button
              onClick={() => speak(currentWord.word)}
              disabled={isSpeaking}
              className="mb-6 px-4 py-2 rounded-full glass-light inline-flex items-center gap-2"
            >
              <span>{isSpeaking ? '🔊' : '🔈'}</span>
              <span>Listen</span>
            </button>
            
            {!showAnswer ? (
              <button
                onClick={() => setShowAnswer(true)}
                className="w-full py-4 rounded-xl bg-primary-500/20 border border-primary-500 font-semibold"
              >
                Show Meaning
              </button>
            ) : (
              <div className="animate-fade-in">
                {/* Tamil Meaning */}
                <div className="glass-light rounded-xl p-4 mb-4">
                  <p className="text-2xl font-bold tamil mb-2">{currentWord.tamil}</p>
                </div>
                
                {/* Example Sentences */}
                <div className="text-left space-y-2 mb-6">
                  {currentWord.sentences?.map((sentence, i) => (
                    <div key={i} className="p-3 rounded-lg bg-dark-700/50">
                      <p className="text-sm">{sentence}</p>
                      {currentWord.sentencesTamil?.[i] && (
                        <p className="text-xs text-slate-500 tamil mt-1">{currentWord.sentencesTamil[i]}</p>
                      )}
                    </div>
                  ))}
                </div>
                
                {/* Rating Buttons */}
                <p className="text-sm text-slate-400 mb-3">How well do you know this word?</p>
                <div className="grid grid-cols-4 gap-2">
                  <button
                    onClick={() => rateWord(0)}
                    className="py-3 rounded-xl bg-error-500/20 text-error-400 font-medium text-sm"
                  >
                    Again
                  </button>
                  <button
                    onClick={() => rateWord(1)}
                    className="py-3 rounded-xl bg-warning-500/20 text-warning-400 font-medium text-sm"
                  >
                    Hard
                  </button>
                  <button
                    onClick={() => rateWord(2)}
                    className="py-3 rounded-xl bg-primary-500/20 text-primary-400 font-medium text-sm"
                  >
                    Good
                  </button>
                  <button
                    onClick={() => rateWord(3)}
                    className="py-3 rounded-xl bg-success-500/20 text-success-400 font-medium text-sm"
                  >
                    Easy
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    )
  }
  
  // Complete
  if (mode === 'complete') {
    const percentage = Math.round((sessionScore.correct / sessionScore.total) * 100)
    
    return (
      <div className="px-4 py-6 max-w-lg mx-auto">
        <div className="text-center animate-bounce-in pt-12">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-success-500 to-primary-500 flex items-center justify-center text-5xl mx-auto mb-6">
            🎉
          </div>
          <h1 className="text-3xl font-bold mb-2">Session Complete!</h1>
          <p className="text-slate-400 tamil mb-6">அமர்வு முடிந்தது!</p>
          
          <div className="glass rounded-2xl p-6 mb-6">
            <p className="text-4xl font-bold text-primary-400 mb-1">{percentage}%</p>
            <p className="text-slate-400">{sessionScore.correct} / {sessionScore.total} correct</p>
          </div>
          
          <div className="space-y-3">
            <button
              onClick={() => setMode('menu')}
              className="w-full py-4 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 font-semibold btn-glow"
            >
              Continue
            </button>
          </div>
        </div>
      </div>
    )
  }
  
  return null
}
