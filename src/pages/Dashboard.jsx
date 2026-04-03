import { useState } from 'react';
import Sidebar from '../components/layout/Sidebar';
import TopNav from '../components/layout/TopNav';
import NoteCard from '../components/NoteCard';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const DUMMY_NOTES = [
  { id: 1, title: 'Project Euler Brainstorming', preview: 'Discussing the initial approach to solving problem 4...', updatedAt: '2 mins ago', collaborators: 3 },
  { id: 2, title: 'Weekly Sync Notes', preview: 'UI revamp targets and backend API optimization...', updatedAt: '1 hour ago', collaborators: 5 },
  { id: 3, title: 'Marketing Q3 Plan', preview: 'Focus on inbound content and product-led growth...', updatedAt: 'Yesterday', collaborators: 2 },
  { id: 4, title: 'Design System Tokens', preview: 'Colors, typography, spacing and shadows...', updatedAt: '2 days ago', collaborators: 1 },
];

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleCreateNote = () => {
    // Generate a new ID and navigate to it
    const newId = Math.floor(Math.random() * 1000) + 10;
    navigate(`/notes/${newId}`);
  };

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Sidebar - desktop and mobile */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNav setSidebarOpen={setSidebarOpen} onCreateNote={handleCreateNote} />
        
        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Recent Notes</h1>
              <button 
                onClick={handleCreateNote}
                className="md:hidden flex items-center justify-center bg-primary-600 text-white rounded-full w-12 h-12 shadow-lg hover:bg-primary-700 transition"
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {/* Create new note card */}
              <div 
                onClick={handleCreateNote}
                className="hidden md:flex flex-col items-center justify-center p-6 border-2 border-dashed border-border rounded-2xl text-slate-400 hover:text-primary-600 hover:border-primary-300 hover:bg-primary-50 dark:hover:bg-slate-800 transition-all cursor-pointer min-h-[220px]"
              >
                <Plus className="w-10 h-10 mb-2 text-primary-500" />
                <span className="font-medium">Create New Note</span>
              </div>

              {/* Render Dummy Notes */}
              {DUMMY_NOTES.map(note => (
                <NoteCard key={note.id} note={note} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
