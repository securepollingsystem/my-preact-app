import { useLocation } from 'preact-iso';

export function Header() {
  const { url } = useLocation();

  return (
    <header>
      <nav>
        <a href="/search" class={url == '/search' && 'active'}>
          Search
        </a>
        <a href="/my_screed" class={url == '/my_screed' && 'active'}>
          My Screed
        </a>
        <a href="/" class={url == '/' && 'active'}>
          Home
        </a>
        <a href="/404" class={url == '/404' && 'active'}>
          404
        </a>
      </nav>
    </header>
  );
}
