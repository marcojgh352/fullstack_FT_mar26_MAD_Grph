// SW Pelis //

async function getData() {
  const ask = await fetch("https://swapi.info/api/films");
  const mov = await ask.json();

  const titles = mov.map(m => m.title);
  const dates = mov.map(m => new Date(m.release_date).getFullYear());;

  return { titles, dates };
}

async function drawChart() {
  const { titles, dates } = await getData();

  new Chartist.Line('.ct-chart', {
    labels: titles,
    series: [dates]
  }, {
    // fullWidth: true,
    chartPadding: {
      right: 40
    },
    height: "600px"
  });
}

drawChart();

// SW Characters //

async function getNames() {
  const ask = await fetch("https://swapi.info/api/people");
  const cha = await ask.json();

  const names = cha.slice(0,30).map(p => p.name);
  const movies = cha.slice(0,30).map(p => p.films.length);
  

  return { names, movies };
}

async function drawCharac() {
  const { names, movies } = await getNames();

  new Chartist.Bar('.uno.ct-chart', { // 👈 fix selector too
    labels: names,
    series: [movies]
  }, {
    chartPadding: {
      right: 40
    },
    height: "600px"
  });
}

drawCharac();





