import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import Lessons from './pages/Lessons'
import Lesson from './pages/Lesson'
import Practice from './pages/Practice'
import Vocabulary from './pages/Vocabulary'
import Profile from './pages/Profile'
import RolePlay from './pages/RolePlay'
import RolePlaySession from './pages/RolePlaySession'
import Exercises from './pages/Exercises'
import WordPacks from './pages/WordPacks'
import WordPackLearn from './pages/WordPackLearn'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="lessons" element={<Lessons />} />
        <Route path="lesson/:lessonId" element={<Lesson />} />
        <Route path="practice" element={<Practice />} />
        <Route path="vocabulary" element={<Vocabulary />} />
        <Route path="profile" element={<Profile />} />
        <Route path="roleplay" element={<RolePlay />} />
        <Route path="roleplay/:scenarioId" element={<RolePlaySession />} />
        <Route path="exercises" element={<Exercises />} />
        <Route path="wordpacks" element={<WordPacks />} />
        <Route path="wordpack/:packId" element={<WordPackLearn />} />
      </Route>
    </Routes>
  )
}

export default App


