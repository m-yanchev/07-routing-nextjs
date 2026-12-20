'use client';

import { useQuery, useMutation, useQueryClient, keepPreviousData } from '@tanstack/react-query';
import { useDebouncedCallback } from 'use-debounce';
import { useState } from 'react';
import { fetchNotes, deleteNote, createNote } from '@/lib/api';
import NoteList from '@/components/NoteList/NoteList';
import SearchBox from '@/components/SearchBox/SearchBox';
import Pagination from '@/components/Pagination/Pagination';
import Modal from '@/components/Modal/Modal';
import NoteForm from '@/components/NoteForm/NoteForm';
import type { NewNote, NoteTag } from '@/types/note';
import css from './NotesPage.module.css';

interface NotesClientProps {
  tag?: NoteTag;
}

const DEBOUNCE_DELAY = 500;

const NotesClient = ({ tag }: NotesClientProps) => {
  const queryClient = useQueryClient();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, isError, isLoading } = useQuery({
    queryKey: ['notes', tag, search, page],
    queryFn: ({ queryKey }) => {
      const [, tag, search, page] = queryKey as ['notes', NoteTag, string, number];
      return fetchNotes({ tag, search, page });
    },
    placeholderData: keepPreviousData,
  });

  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      setIsModalOpen(false);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });

  const handleSearchChange = useDebouncedCallback((value: string) => {
    setSearch(value);
    setPage(1);
  }, DEBOUNCE_DELAY);

  const handleSubmitNoteForm = (values: NewNote) => {
    createMutation.mutate(values);
  };

  const handleFormCancel = () => {
    setIsModalOpen(false);
  };

  const notes = data?.notes ?? [];
  const totalPages = data?.totalPages ?? 0;
  const isNotFoundNotes = !isLoading && notes.length === 0;
  const isSomeError = isError || deleteMutation.isError;

  return (
    <div className={css.app}>
      <div className={css.toolbar}>
        <SearchBox value={search} onChange={handleSearchChange} />
        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={page}
            onPageChange={nextPage => setPage(nextPage)}
          />
        )}
        <button className={css.button} onClick={() => setIsModalOpen(true)}>
          Create note +
        </button>
      </div>
      {!isSomeError && !isLoading && !isNotFoundNotes && (
        <NoteList notes={notes} onDelete={id => deleteMutation.mutate(id)} />
      )}
      {isModalOpen && (
        <Modal>
          <NoteForm
            onCancel={handleFormCancel}
            onSubmit={handleSubmitNoteForm}
            isPending={createMutation.isPending}
            isError={createMutation.isError}
          />
        </Modal>
      )}
    </div>
  );
};

export default NotesClient;
