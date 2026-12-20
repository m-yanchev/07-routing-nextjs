import { HydrationBoundary, QueryClient, dehydrate } from '@tanstack/react-query';
import NotesClient from './Notes.client';
import { fetchNotes } from '@/lib/api';
import { NoteTag } from '@/types/note';
import { notFound } from 'next/navigation';

interface NotesProps {
  params: Promise<{ slug: string[] }>;
}

const Notes = async ({ params }: NotesProps) => {
  const { slug } = await params;

  const capitalize = (str: string) => str[0].toUpperCase() + str.slice(1);
  const checkNoteTag = (str: string) => Object.values(NoteTag).includes(capitalize(str) as NoteTag);

  if (slug.length !== 1 || (slug[0] !== 'all' && !checkNoteTag(slug[0]))) {
    notFound();
  }

  const tag = slug[0] == 'all' ? undefined : (capitalize(slug[0]) as NoteTag);

  const queryClient = new QueryClient();
  await queryClient.query({
    queryKey: ['notes', tag],
    queryFn: () => fetchNotes({ tag }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
};

export default Notes;
