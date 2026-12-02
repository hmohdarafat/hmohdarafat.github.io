document.body.insertAdjacentHTML('afterbegin', `
  <header>
    <h1>Mohd Arafat Hossain</h1>
    <nav>
      <a href="/about/">About Me</a>
      <a href="/blogs/">Blog</a>
      <a href="/contact/">Contact Me</a>
    </nav>
  </header>
`);

if (location.pathname.startsWith('/blogs/posts/')) {
  const main = document.querySelector('main');
  if (main) {
    main.classList.add('post');
    const firstSmall = main.querySelector('h1 + small, h2 + small, small');
    if (firstSmall) firstSmall.classList.add('post-meta');
  }
}