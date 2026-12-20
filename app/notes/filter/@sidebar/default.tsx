import { NoteTag } from '@/types/note';
import css from './SidebarNotes.module.css';
import Link from 'next/link';

const noteTagOptions = Object.values(NoteTag);

const SidebarNotes = () => {
  return (
    <ul className={css.menuList}>
      <li className={css.menuItem}>
        <Link href={`/notes/filter/all`} className={css.menuLink}>
          All notes
        </Link>
      </li>
      {noteTagOptions.map(tag => (
        <li key={tag} className={css.menuItem}>
          <Link href={`/notes/filter/${tag.toLowerCase()}`} className={css.menuLink}>
            {tag}
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default SidebarNotes;
