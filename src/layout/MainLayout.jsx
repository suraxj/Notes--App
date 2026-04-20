import { useMemo, useState } from "react";
import { useNotes } from "../context/NotesContext";
import { Archive, Book, FileText, Menu, Plus, Search, Trash } from "lucide-react";
import NoteCard from "../components/NoteCard";
import NoteFormModal from "../components/NoteFormModal";
import NoteViewModal from "../components/NoteViewModal";

const MainLayout = () => {
  const { notes } = useNotes();
  const [currentTab, setCurrentTab] = useState('active'); 
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const [viewingNote, setViewingNote] = useState(null);

  const allTags = useMemo(() => {
    const tags = new Set();
    notes.forEach(note => {
      if (!note.isTrashed && note.tags) {
        note.tags.forEach(t => tags.add(t));
      }
    });
    return Array.from(tags).sort();
  }, [notes]);

  const filteredNotes = useMemo(() => {
    return notes
      .filter(note => {
        if (currentTab === 'active' && (note.isArchived || note.isTrashed)) return false;
        if (currentTab === 'archive' && (!note.isArchived || note.isTrashed)) return false;
        if (currentTab === 'trash' && !note.isTrashed) return false;

        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          if (!note.title.toLowerCase().includes(q) && !note.description.toLowerCase().includes(q)) {
            return false;
          }
        }

        if (selectedTag && (!note.tags || !note.tags.includes(selectedTag))) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return b.updatedAt - a.updatedAt;
      });
  }, [notes, currentTab, searchQuery, selectedTag]);

  const handleEditNote = (note) => {
    setEditingNote(note);
    setIsFormModalOpen(true);
  };

  const handleCreateNote = () => {
    setEditingNote(null);
    setIsFormModalOpen(true);
  };

  const handleViewNote = (note) => {
    setViewingNote(note);
    setIsViewModalOpen(true);
  };

  const navItems = [
    { id: 'active', label: 'My Notes', icon: Book, count: notes.filter(n => !n.isArchived && !n.isTrashed).length },
    { id: 'archive', label: 'Archive', icon: Archive, count: notes.filter(n => n.isArchived && !n.isTrashed).length },
    { id: 'trash', label: 'Trash', icon: Trash, count: notes.filter(n => n.isTrashed).length },
  ];

  return (
    <div className="flex h-screen bg-gray-50 text-gray-800 font-sans">
      
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-20 md:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={`fixed md:static inset-y-0 left-0 w-64 bg-white border-r border-gray-200 z-30 transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'} flex flex-col`}>
        <div className="p-6 flex items-center gap-3 border-b border-gray-100">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
            N
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">Notes App</span>
        </div>

        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentTab(item.id);
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${
                currentTab === item.id 
                  ? 'bg-blue-50 text-blue-700' 
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <item.icon size={18} className={currentTab === item.id ? 'text-blue-600' : 'text-gray-400'} />
              {item.label}
              {item.count > 0 && (
                <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
                  currentTab === item.id ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-500'
                }`}>
                  {item.count}
                </span>
              )}
            </button>
          ))}

          {allTags.length > 0 && (
            <div className="pt-6 mt-6 border-t border-gray-100">
              <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Filters</p>
              <button
                onClick={() => setSelectedTag('')}
                className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all text-sm ${
                  selectedTag === '' ? 'bg-gray-100 text-gray-900 font-medium' : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                All Tags
              </button>
              {allTags.map(tag => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all text-sm ${
                    selectedTag === tag ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                  {tag}
                </button>
              ))}
            </div>
          )}
        </nav>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        <header className="bg-white border-b border-gray-200 px-4 py-3 md:px-8 md:py-4 flex items-center justify-between gap-4 sticky top-0 z-10">
          <div className="flex items-center gap-3 md:hidden">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Menu size={20} />
            </button>
            <span className="font-semibold text-gray-800 capitalize">{currentTab}</span>
          </div>

          <div className="flex-1 max-w-2xl mx-auto md:ml-0 flex items-center relative">
            <Search className="absolute left-3 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search notes by title or content..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-100 border-transparent focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-200 rounded-xl pl-10 pr-4 py-2.5 text-sm transition-all outline-none"
            />
          </div>

          <button
            onClick={handleCreateNote}
            className="hidden md:flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm hover:shadow"
          >
            <Plus size={18} />
            <span>New Note</span>
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-6">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 capitalize hidden md:block">
                  {currentTab === 'active' ? 'My Notes' : currentTab}
                </h1>
                {selectedTag && (
                  <p className="text-sm text-gray-500 mt-1 flex items-center gap-1">
                    Filtered by <span className="font-semibold text-gray-700 bg-gray-200 px-2 py-0.5 rounded-md">#{selectedTag}</span>
                    <button onClick={() => setSelectedTag('')} className="ml-1 text-blue-600 hover:underline">Clear</button>
                  </p>
                )}
              </div>
            </div>

            {filteredNotes.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center px-4">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mb-6">
                  <FileText size={48} strokeWidth={1.5} />
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">No notes found</h3>
                <p className="text-gray-500 max-w-md">
                  {searchQuery 
                    ? `We couldn't find any notes matching "${searchQuery}".` 
                    : currentTab === 'trash'
                      ? "Your trash is empty."
                      : currentTab === 'archive'
                        ? "You haven't archived any notes yet."
                        : "You don't have any notes yet. Create one to get started!"}
                </p>
                {currentTab === 'active' && !searchQuery && (
                  <button
                    onClick={handleCreateNote}
                    className="mt-6 bg-white border border-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors shadow-sm"
                  >
                    Create Note
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredNotes.map((note) => (
                  <NoteCard 
                    key={note.id} 
                    note={note} 
                    onEdit={handleEditNote}
                    onView={handleViewNote}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        <button
          onClick={handleCreateNote}
          className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all z-20"
        >
          <Plus size={24} />
        </button>

      </main>

      <NoteFormModal 
        isOpen={isFormModalOpen} 
        onClose={() => setIsFormModalOpen(false)} 
        initialData={editingNote} 
      />
      <NoteViewModal 
        isOpen={isViewModalOpen} 
        onClose={() => setIsViewModalOpen(false)} 
        note={viewingNote} 
      />

    </div>
  );
};
export default MainLayout;