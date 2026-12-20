'use client';

import { useQuery } from '@tanstack/react-query';
import { useParams, useRouter } from 'next/navigation';
import { fetchNoteById } from '@/lib/api';
import Modal from '@/components/Modal/Modal';
import NoteDetails from '@/components/NoteDetails/NoteDetails';

const NotePreviewClient = () => {
  const router = useRouter();

  const { id } = useParams<{ id: string }>();

  const {
    data: note,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['note', id],
    queryFn: () => fetchNoteById(id),
    refetchOnMount: false,
  });

  if (isLoading) return <p>Loading, please wait...</p>;

  if (error || !note) return <p>Something went wrong.</p>;

  const handleGoBack = () => {
    router.back();
  };

  return (
    <Modal>
      <NoteDetails
        onGoBack={handleGoBack}
        note={note}
      />
    </Modal>
  );
};

export default NotePreviewClient;
