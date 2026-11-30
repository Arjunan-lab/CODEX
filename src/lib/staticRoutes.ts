import { chapters, programs } from '../data/reel.ts';
const origin = 'https://portfolio-ten-murex-czflaxvtcn.vercel.app';
const name = 'Arjunan V';
const description =
  'Arjunan V’s engineering portfolio in applied machine learning, full-stack systems and intelligent automation.';
const escape = (s: string) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
const routes = [
  '/',
  '/about',
  '/experience',
  '/work',
  '/contact',
  ...chapters.map((c) => '/work/' + c.slug),
];
export function staticDocuments(template: string) {
  const work = chapters
    .map(
      (c) =>
        '<li><a href="/work/' + c.slug + '">' + escape(c.title) + '</a></li>',
    )
    .join('');
  const listing = '<ul>' + work + '</ul>';
  const email =
    '<a href="mailto:arjunan.velmurugan27@gmail.com">arjunan.velmurugan27@gmail.com</a>';
  const pages: Record<string, [string, string]> = {
    '/': [
      'AI/ML Engineer & Full-Stack Developer',
      '<p>B.Tech Information Technology, KPR Institute of Engineering and Technology.</p>' +
        listing,
    ],
    '/about': [
      'About',
      '<p>Third year · Fifth semester · CGPA 8.38</p><p>B.Tech Information Technology, KPR Institute of Engineering and Technology.</p>',
    ],
    '/experience': [
      'Experience',
      '<ul>' +
        programs
          .map(
            (p) => '<li>' + escape(p.title) + ' · ' + escape(p.role) + '</li>',
          )
          .join('') +
        '</ul>',
    ],
    '/work': ['Selected work', listing],
    '/contact': ['Contact', email],
  };
  return routes.map((path) => {
    const chapter = chapters.find((c) => path === '/work/' + c.slug);
    const [label, body] = chapter
      ? [
          chapter.title,
          '<p>' +
            escape(chapter.summary) +
            '</p><ul>' +
            chapter.features
              .map((f) => '<li>' + escape(f.name) + ' · ' + f.status + '</li>')
              .join('') +
            '</ul>',
        ]
      : pages[path];
    const title = escape(name + ' | ' + label),
      desc = escape(chapter?.summary ?? description);
    let html = template
      .replace(/<title>.*?<\/title>/, '<title>' + title + '</title>')
      .replace(/(name="description" content=")[^"]*/, '$1' + desc)
      .replace(/(rel="canonical" href=")[^"]*/, '$1' + origin + path);
    for (const [field, value] of Object.entries({
      title,
      description: desc,
      url: origin + path,
    })) {
      html = html.replace(
        new RegExp(
          '((?:property="og:|name="twitter:)' + field + '" content=")[^"]*',
          'g',
        ),
        '$1' + value,
      );
    }
    html = html.replace(
      /<main class="fallback frame">[\s\S]*?<\/main>/,
      '<main class="fallback frame"><h1>' +
        escape(path === '/' ? name : label) +
        '</h1><p>' +
        escape(path === '/' ? label : name) +
        '</p>' +
        body +
        '<nav><a href="/">Opening</a> · <a href="/work">Work</a> · <a href="/experience">Experience</a> · <a href="/contact">Contact</a></nav>' +
        email +
        '</main>',
    );
    return { path, html };
  });
}
