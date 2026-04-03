import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Share2, Clock, Sparkles, X, UserPlus, Save, ArrowLeft, MoreVertical } from 'lucide-react';

export default function NoteEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState('Untitled Note');
  const [content, setContent] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summary, setSummary] = useState('');
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [isSaved, setIsSaved] = useState(true);

  const handleGenerateSummary = () => {
    setIsSummarizing(true);
    setTimeout(() => {
      setSummary("This is an AI-generated summary of your note. It concisely captures the main points so your team can get up to speed quickly.");
      setIsSummarizing(false);
    }, 1500);
  };

  const handleContentChange = (e) => {
    setContent(e.target.value);
    setIsSaved(false);
    // Dummy auto-save trigger
    setTimeout(() => setIsSaved(true), 1000);
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Editor Header */}
      <header className="h-16 flex items-center justify-between px-4 sm:px-6 border-b border-border bg-surface shrink-0">
        <div className="flex items-center gap-4 flex-1">
          <button onClick={() => navigate('/dashboard')} className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <input 
            type="text" 
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="text-xl sm:text-2xl font-bold bg-transparent border-none focus:outline-none focus:ring-0 text-foreground w-full max-w-md placeholder:text-slate-300"
            placeholder="Note Title"
          />
          
          <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-400">
            {isSaved ? <span className="flex items-center gap-1"><Save className="w-3.5 h-3.5"/> Saved to cloud</span> : <span className="text-yellow-600">Saving...</span>}
          </div>
        </div>
        
        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden md:flex items-center mr-2">
            <span className="flex h-2 w-2 relative mr-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs text-slate-500">2 typing...</span>
          </div>

          <Link to={`/notes/${id}/history`} className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition" title="Version History">
            <Clock className="w-5 h-5" />
          </Link>
          
          <button 
            onClick={() => setIsShareModalOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 font-medium rounded-lg hover:bg-primary-100 dark:hover:bg-primary-900/40 transition"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      </header>

      {/* Editor Body */}
      <div className="flex-1 flex overflow-hidden">
        {/* Main Editor Area */}
        <div className="flex-1 flex flex-col w-full h-full p-4 sm:p-8 overflow-y-auto">
          <div className="max-w-4xl mx-auto w-full h-full flex flex-col">
            {/* Toolbar mock */}
            <div className="flex items-center gap-2 p-2 mb-4 bg-surface border border-border rounded-lg shadow-sm w-fit text-slate-500">
              <button className="px-2 py-1 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 rounded">B</button>
              <button className="px-2 py-1 italic hover:bg-slate-100 dark:hover:bg-slate-800 rounded">I</button>
              <button className="px-2 py-1 underline hover:bg-slate-100 dark:hover:bg-slate-800 rounded">U</button>
              <div className="w-px h-4 bg-border mx-1"></div>
              <button className="px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-sm font-medium focus:outline-none">H1</button>
              <button className="px-2 py-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded text-sm font-medium focus:outline-none">H2</button>
            </div>
            
            <textarea 
              className="flex-1 w-full resize-none text-lg leading-relaxed text-foreground bg-transparent border-none focus:outline-none focus:ring-0 placeholder:text-slate-300"
              placeholder="Start typing your note here..."
              value={content}
              onChange={handleContentChange}
            />
          </div>
        </div>

        {/* AI Summary Sidebar (desktop only) */}
        <div className="hidden lg:flex flex-col w-80 border-l border-border bg-surface p-6">
          <div className="flex items-center gap-2 mb-6 text-primary-600 dark:text-primary-400">
            <Sparkles className="w-5 h-5" />
            <h3 className="font-bold">AI Assistant</h3>
          </div>
          
          {summary ? (
            <div className="bg-primary-50 dark:bg-primary-900/10 p-4 rounded-xl border border-primary-100 dark:border-primary-900/30">
              <h4 className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">Summary</h4>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{summary}</p>
            </div>
          ) : (
            <div className="text-center mt-10">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-slate-400" />
              </div>
              <p className="text-sm text-slate-500 mb-6">Instantly summarize long notes to capture key action items.</p>
              <button 
                onClick={handleGenerateSummary}
                disabled={isSummarizing || !content}
                className="w-full bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-medium py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-slate-800 transition disabled:opacity-50"
              >
                {isSummarizing ? (
                  <span className="animate-pulse">Generating...</span>
                ) : (
                  <>Generate Summary</>
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Share Modal */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in">
          <div className="bg-surface rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in-95">
            <div className="px-6 py-4 border-b border-border flex justify-between items-center">
              <h3 className="text-lg font-bold text-foreground">Share Note</h3>
              <button onClick={() => setIsShareModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-6">
              <div className="flex gap-2 mb-6">
                <input 
                  type="email" 
                  placeholder="Add people by email..."
                  className="flex-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 bg-background text-foreground"
                />
                <button className="bg-primary-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition">
                  Invite
                </button>
              </div>

              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">People with access</h4>
              <div className="space-y-4">
                {[
                  { name: 'You', email: 'you@example.com', role: 'Owner' },
                  { name: 'Alice Smith', email: 'alice@example.com', role: 'Editor' }
                ].map((user, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-bold text-sm">
                        {user.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{user.name}</p>
                        <p className="text-xs text-slate-500">{user.email}</p>
                      </div>
                    </div>
                    <span className="text-sm text-slate-500">{user.role}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 flex justify-end">
              <button 
                onClick={() => setIsShareModalOpen(false)}
                className="px-6 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-lg text-sm font-medium hover:bg-slate-800 dark:hover:bg-slate-200 transition"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
