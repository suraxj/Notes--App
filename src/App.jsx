import React from 'react';
import { NotesProvider } from './context/NotesContext'; 
import MainLayout from './layout/MainLayout';

export default function App() {
  return (
    <NotesProvider>
      <MainLayout />
    </NotesProvider>
  );
}