import { FaGithub } from 'react-icons/fa';
import { profile } from '../data/content';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} {profile.name}</p>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">
          <FaGithub aria-hidden="true" /> GitHub
        </a>
      </div>
    </footer>
  );
}
