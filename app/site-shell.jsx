import profile from '../content/profile.json';

const navigation = [
  ['experience', 'Experience'],
  ['projects', 'Case studies'],
  ['skills', 'Skills'],
  ['education', 'Education'],
  ['contact', 'Contact'],
];

export function SiteHeader({ home = false }) {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <a className="brand" href={home ? '#top' : '/'}><span aria-hidden="true">{profile.initials}</span>{profile.name}</a>
          <nav aria-label="Primary">
            {navigation.map(([id, label]) => <a key={id} href={(home ? '' : '/') + '#' + id}>{label}</a>)}
          </nav>
          <a className="header-resume" href={profile.resume} target="_blank" rel="noopener">Résumé</a>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return <footer className="shell footer"><p>{profile.name} · {profile.title}</p><a href="#top">Back to top</a></footer>;
}
