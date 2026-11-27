fetch('https://gocooltiffin.com/')
  .then(r => r.text())
  .then(html => {
    // Search for images, banners, sliders
    const imgMatches = html.match(/<img[^>]+>/g) || [];
    console.log('Total images:', imgMatches.length);
    console.log('First 5 images:', imgMatches.slice(0, 5));
    // Check titles / headings
    const h1s = html.match(/<h[1-3][^>]*>[\s\S]*?<\/h[1-3]>/gi) || [];
    console.log('Headings:', h1s.slice(0, 8));
  });
