import type { Note } from '@/types/note';
import css from './NoteDetails.module.css';

interface NoteDetailsProps {
  onGoBack: () => void;
  note: Note;
}

const NoteDetails = ({ onGoBack, note }: NoteDetailsProps) => {
  const formattedDate = note.updatedAt
    ? `Updated at: ${note.updatedAt}`
    : `Created at: ${note.createdAt}`;

  return (
    <div className={css.container}>
      <div className={css.item}>
        <button className={css.backBtn} onClick={onGoBack}>
          Back
        </button>
        <div className={css.header}>
          <h2>{note.title}</h2>
        </div>
        <p className={css.tag}>{note.tag}</p>
        <p className={css.content}>{note.content}</p>
        <p className={css.date}>{formattedDate}</p>
      </div>
    </div>
  );
};

export default NoteDetails;
