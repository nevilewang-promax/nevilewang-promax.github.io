const work = [
  ['Pathfinder','rail','Go · Graph algorithms · Simulation',
   'Our team improved rail network throughput by over 120%, measured in trains per turn.',
   'Hive Helsinki · Team project',
   ['Finding alternative routes','I represented stations and tracks as a graph and used breadth-first search to find alternative routes. Sending every train along the shortest route can leave trains waiting for the same station.'],
   ['Distributing traffic','I designed a greedy allocation algorithm that weighs route length, the number of trains already assigned and shared track segments. A longer route can be a better choice when it avoids a bottleneck.'],
   ['Comparing schedules','I simulated simultaneous movements under station and track capacity limits. We compared trains per turn against our initial version and increased throughput by over 120%.'],'pathfinder'],
  ['Household Chores','home','Go · PostgreSQL · React · TypeScript',
   'A shared family app that lets people claim chores and earn rewards, even when two people tap at once.',
   'Personal project · Deployed application',
   ['One place for assignments and rewards','I built and deployed a React app with Supabase Auth. After evaluating database designs suggested by Codex, I chose a single Go service backed by PostgreSQL to manage both assignments and rewards.'],
   ['Handling simultaneous claims','I used transactions and row locks so only one person can claim a task. I checked AI-generated code with automated integration tests for concurrent requests, duplicate rewards and transaction rollback.'],
   ['Keeping the app running','On every push, GitHub Actions runs Go tests, PostgreSQL integration tests, TypeScript checks and a React production build. Scheduled health checks alert me to API outages and database connectivity failures.'],'chores'],
  ['Movies API','film','Go · SQLite · REST',
   'A film catalog that saves each movie, its cast and its genres in a single transaction.',
   'Hive Helsinki · Film catalog',
   ['Separating business logic from SQL','I injected repository interfaces into the service layer. This keeps the rules for creating a movie separate from the SQLite queries that store it.'],
   ['Preventing partial writes','A movie can have several cast members and genres. I grouped the movie and its relationships into one transaction. If a link fails to save, the database rolls back the entire change.'],'movies-api'],
  ['Racetracker','race','Node.js · Socket.IO',
   'Live race control that keeps flags, countdowns and lap times in sync across multiple displays.',
   'Hive Helsinki · Team project',
   ['Different views of one race','Officials need to prepare sessions, change flags and record lap crossings. Drivers and spectators need to see the queue, countdown and standings as the race unfolds.'],
   ['Keeping screens in sync','My teammates and I built a Node.js server using Socket.IO to send updates to connected displays. When an official changes a flag, spectators and drivers can see the new track status without refreshing the page.'],'racetracker']
]
const modal = document.querySelector('dialog')
work.forEach(([name,art,stack,summary,context,...notes],i)=>{
  const card = document.createElement('article')
  card.innerHTML = `<div class="cover"><img src="${art}.svg" alt=""><small>0${i+1}</small></div>
  <div class="copy"><h3><button>${name} <span>↗</span></button></h3><small>${stack}</small><p>${summary}</p></div>`
  document.querySelector('.grid').append(card)
  const repo = typeof notes.at(-1)==='string' ? notes.pop() : ''
  card.querySelector('button').onclick=()=>{
    document.querySelector('#detail').innerHTML=`<small>${context}</small><h2 id="title">${name}</h2><small>${stack}</small>
    <div class="links">
      ${repo === 'chores' ? '<a class="primary" target="_blank" rel="noopener noreferrer" href="https://fishfolio.uk/chores/">Open live app ↗</a>' : ''}
      <a class="${repo === 'chores' ? '' : 'primary'}" target="_blank" rel="noopener noreferrer" href="https://github.com/nevilewang-promax/${repo}">View code on GitHub ↗</a>
    </div>
    ${notes.map(([heading,body])=>`<h3>${heading}</h3><p>${body}</p>`).join('')}`
    modal.showModal()
    modal.scrollTop=0
  }
})
modal.onclick=e=>{if(e.target===modal && !modal.matches(':hover'))modal.close()}

