import { createRoot } from 'react-dom/client';

const oldSections = ['home','treatment','implants','prosthetics','whitening','prices','doctors','advantages','offers','reviews','contacts','about'];
if (new URLSearchParams(location.search).has('clinic') || oldSections.includes(location.hash.slice(1))) {
  void import('./main.jsx').then(() => requestAnimationFrame(() =>
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  ));
} else {
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#f0f1f2');
  void import('./GleamCraft').then(({ default: GleamCraft }) => {
    createRoot(document.getElementById('root')!).render(<GleamCraft />);
  });
}
