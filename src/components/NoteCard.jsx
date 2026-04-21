import { Archive, Edit2, Pin, RotateCcw, Trash2, X } from "lucide-react";
import { useNotes } from "../context/NotesContext";

const NoteCard = ({ note, onEdit, onView }) => {
  const { togglePin, toggleArchive, moveToTrash, restoreFromTrash, permanentlyDelete } = useNotes();

  return (
    <div className="group bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg transition-all duration-200 flex flex-col h-full relative overflow-hidden">
      {note.isPinned && (
        <div className="absolute top-0 right-0 w-12 h-12 overflow-hidden">
          <div className="absolute transform rotate-45 bg-amber-400 text-white text-xs font-bold py-1 right-[-25px] top-[15px] w-[100px] text-center shadow-sm">
             Pinned
          </div>
        </div>
      )}

      <div 
        className="`flex-grow` cursor-pointer" 
        onClick={() => onView(note)}
      >
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-1 pr-8 mb-2">
          {note.title}
        </h3>
        <p className="text-gray-600 text-sm line-clamp-3 mb-4 `flex-grow`">
          {note.description || <span className="italic opacity-50">No description</span>}
        </p>
        
        {note.tags && note.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {note.tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md">
                #{tag}
              </span>
            ))}
            {note.tags.length > 3 && (
              <span className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-md">
                +{note.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-auto gap-2">
        <span className="text-xs text-gray-400 font-medium shrink-0">
          {new Date(note.updatedAt).toLocaleDateString()}
        </span>
        
        <div className="flex gap-1 flex-wrap justify-end">
          {!note.isTrashed ? (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); onEdit(note); }}
                className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                title="Edit"
              >
                <Edit2 size={16} />
              </button>
              {!note.isArchived && (
                <button
                  onClick={(e) => { e.stopPropagation(); togglePin(note.id); }}
                  className={`p-1.5 rounded-md transition-colors ${
                    note.isPinned 
                      ? 'text-amber-500 bg-amber-50 hover:bg-amber-100' 
                      : 'text-gray-400 hover:text-amber-600 hover:bg-amber-50'
                  }`}
                  title={note.isPinned ? "Unpin" : "Pin"}
                >
                  <Pin size={16} className={note.isPinned ? "fill-current" : ""} />
                </button>
              )}
              <button
                onClick={(e) => { e.stopPropagation(); toggleArchive(note.id); }}
                className={`p-1.5 rounded-md transition-colors ${
                  note.isArchived
                    ? 'text-indigo-500 bg-indigo-50 hover:bg-indigo-100'
                    : 'text-gray-400 hover:text-indigo-600 hover:bg-indigo-50'
                }`}
                title={note.isArchived ? "Unarchive" : "Archive"}
              >
                <Archive size={16} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); moveToTrash(note.id); }}
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                title="Move to Trash"
              >
                <Trash2 size={16} />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); restoreFromTrash(note.id); }}
                className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded-md transition-colors flex items-center gap-1 text-xs font-medium pr-2"
                title="Restore"
              >
                <RotateCcw size={16} />
                Restore
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); permanentlyDelete(note.id); }}
                className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors flex items-center gap-1 text-xs font-medium pr-2"
                title="Delete Permanently"
              >
                <X size={16} />
                Delete
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
export default NoteCard;