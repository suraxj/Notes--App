import React, { useState, useEffect, createContext, useContext, useMemo } from 'react';

const NotesContext = createContext();

export const useNotes = () => {
  const context = useContext(NotesContext);
  if (!context) {
    throw new Error("useNotes must be used within a NotesProvider");
  }
  return context;
};


export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState(() => {
    try {
      const saved = localStorage.getItem('notes_app_data');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('notes_app_data', JSON.stringify(notes));
  }, [notes]);

  const addNote = (note) => {
    const newNote = {
      ...note,
      id: Date.now().toString(),
      isPinned: false,
      isArchived: false,
      isTrashed: false,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const updateNote = (id, updatedFields) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, ...updatedFields, updatedAt: Date.now() } : note
      )
    );
  };

  const togglePin = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, isPinned: !note.isPinned } : note
      )
    );
  };

  const toggleArchive = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? { ...note, isArchived: !note.isArchived, isPinned: false }
          : note
      )
    );
  };

  const moveToTrash = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id
          ? { ...note, isTrashed: true, isPinned: false, isArchived: false }
          : note
      )
    );
  };

  const restoreFromTrash = (id) => {
    setNotes((prev) =>
      prev.map((note) =>
        note.id === id ? { ...note, isTrashed: false } : note
      )
    );
  };

  const permanentlyDelete = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const value = useMemo(() => ({
    notes,
    addNote,
    updateNote,
    togglePin,
    toggleArchive,
    moveToTrash,
    restoreFromTrash,
    permanentlyDelete,
  }), [notes]);

  return (
    <NotesContext.Provider value={value}>
      {children}
    </NotesContext.Provider>
  );
};
export default NotesContext;