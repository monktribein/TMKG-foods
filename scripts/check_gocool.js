fetch('https://gocooltiffin.com/')
  .then(r => r.text())
  .then(html => {
    console.log('HTML length:', html.length);
    const swiper = html.includes('swiper') ? 'has swiper' : 'no swiper';
    const slick = html.includes('slick') ? 'has slick' : 'no slick';
    const owl = html.includes('owl') ? 'has owl' : 'no owl';
    const carousel = html.includes('carousel') ? 'has carousel' : 'no carousel';
    console.log({ swiper, slick, owl, carousel });
    const matches = html.match(/<section[^>]*class="[^"]*hero[^"]*"[\s\S]*?<\/section>/i) ||
                    html.match(/<div[^>]*class="[^"]*slider[^"]*"[\s\S]*?<\/div>/i);
    if (matches) console.log('Hero/Slider snippet:', matches[0].slice(0, 300));
  })
  .catch(e => console.error(e.message));
