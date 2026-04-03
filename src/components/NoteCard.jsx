import { Link } from 'react-router-dom';
import { Users, Clock } from 'lucide-react';

export default function NoteCard({ note }) {
  return (
    <Link 
      to={`/notes/${note.id}`}
      className="group block p-5 rounded-2xl bg-surface border border-border hover:shadow-lg hover:border-primary-200 transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden min-h-[220px] flex flex-col"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <h3 className="text-lg font-bold text-foreground mb-2 line-clamp-2">{note.title}</h3>
      <p className="text-sm text-slate-500 line-clamp-3 mb-4 flex-1">
        {note.preview}
      </p>
      
      <div className="flex items-center justify-between text-xs font-medium text-slate-400 mt-auto pt-4 border-t border-border">
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          {note.updatedAt}
        </div>
        {note.collaborators > 1 && (
          <div className="flex items-center gap-1.5 bg-primary-50 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 px-2 py-1 rounded-md">
            <Users className="w-3.5 h-3.5" />
            {note.collaborators}
          </div>
        )}
      </div>
    </Link>
  );
}
