import { useEffect } from 'react';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Keegan Hinton` : 'Keegan Hinton | IT Specialist & Linux Sysadmin';
  }, [title]);
}
