const NoteViewModal = ({ isOpen, onClose, note }) => {
  if (!note) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Note Details">
      <div className="space-y-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{note.title}</h1>
          <p className="text-sm text-gray-500 mt-1">
            Last updated: {new Date(note.updatedAt).toLocaleString()}
          </p>
        </div>
        
        {note.tags && note.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {note.tags.map((tag, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-700 border border-blue-100"
              >
                <TagIcon size={12} />
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="prose max-w-none text-gray-700 whitespace-pre-wrap mt-4 bg-gray-50 p-4 rounded-lg border border-gray-100 min-h-[150px]">
          {note.description || <span className="text-gray-400 italic">No description provided.</span>}
        </div>
      </div>
    </Modal>
  );
};
export default NoteViewModal;