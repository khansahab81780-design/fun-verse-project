
    // Data: moods and example captions
    const moods = [
      { id: 'happy', label: 'Happy 😄' },
      { id: 'sad', label: 'Sad 😔' },
      { id: 'bored', label: 'Bored 😑' },
      { id: 'motivated', label: 'Motivated 🔥' }
    ];

    // sample posts mapped to mood (small demo)
    const samplePosts = {
      happy: [
        { title: 'Comedy sketch: Roommate pranks', author:'Ria', time:'2h ago' },
        { title: 'Top 5 happy beats 🔊', author:'DJ Hari', time:'4h ago' }
      ],
      sad: [
        { title: 'Slow piano loop for rainy nights', author:'Aman', time:'6h ago' },
        { title: 'Poem: Tum aur main', author:'Sana', time:'1d ago' }
      ],
      bored: [
        { title: '60-sec magic trick you can learn', author:'Karan', time:'3h ago' },
        { title: '5 weird facts to share', author:'Nisha', time:'8h ago' }
      ],
      motivated: [
        { title: 'Morning routine to crush goals', author:'Coach Rahul', time:'30m ago' },
        { title: 'Quick coding challenge: 10 min', author:'DevS', time:'5h ago' }
      ]
    };

    // initial mood
    let currentMood = 'happy';

    // DOM refs
    const moodBar = document.getElementById('moodBar');
    const feed = document.getElementById('feed');
    const searchInput = document.getElementById('searchInput');

    // create mood chips
    function renderMoodChips(){
      moodBar.innerHTML = '';
      moods.forEach(m => {
        const chip = document.createElement('button');
        chip.className = 'mood-chip' + (m.id === currentMood ? ' active' : '');
        chip.type = 'button';
        chip.innerText = m.label;
        chip.dataset.mood = m.id;
        chip.addEventListener('click', onMoodClick);
        moodBar.appendChild(chip);
      });
    }

    // on mood click
    function onMoodClick(e){
      const newMood = e.currentTarget.dataset.mood;
      if(newMood === currentMood) return;
      currentMood = newMood;
      renderMoodChips();
      renderFeed(); // update feed for new mood
      // subtle scroll to top of feed
      feed.scrollTo({ top:0, behavior:'smooth' });
    }

    // create feed cards (demo images: picsum.photos)
    function renderFeed(){
      feed.innerHTML = '';
      const posts = samplePosts[currentMood] || [];
      // interleave extra filler posts for a fuller feed
      const merged = [];
      for(let i=0;i<6;i++){
        const p = posts[i % posts.length] || { title: 'Trending '+currentMood+' content', author:'FunVerse', time: Math.floor(Math.random()*12)+'h ago' };
        merged.push({...p, imageSeed: Math.floor(Math.random()*1000)+i});
      }

      merged.forEach((p, idx) => {
        const card = document.createElement('article');
        card.className = 'card';
        // image
        const img = document.createElement('img');
        // picsum random image; to avoid caching add seed
        img.src = `https://picsum.photos/seed/${p.imageSeed}/900/600`;
        img.alt = p.title;
        card.appendChild(img);

        // body
        const body = document.createElement('div');
        body.className = 'card-body';
        // caption
        const cap = document.createElement('div');
        cap.className = 'caption';
        cap.innerText = p.title;
        body.appendChild(cap);

        // meta row
        const meta = document.createElement('div');
        meta.className = 'meta';
        meta.innerHTML = `<div>${p.author}</div><div>${p.time}</div>`;
        body.appendChild(meta);

        // actions
        const actions = document.createElement('div');
        actions.className = 'actions';
        const likeBtn = document.createElement('button');
        likeBtn.className = 'btn';
        likeBtn.innerText = '♥ Like';
        likeBtn.addEventListener('click', ()=> {
          likeBtn.innerText = '♥ Liked';
          likeBtn.disabled = true;
        });

        const voteBtn = document.createElement('button');
        voteBtn.className = 'btn vote';
        voteBtn.innerText = 'Vote';
        voteBtn.addEventListener('click', ()=> {
          voteBtn.innerText = 'Voted ✓';
          voteBtn.disabled = true;
        });

        actions.appendChild(likeBtn);
        actions.appendChild(voteBtn);

        body.appendChild(actions);

        card.appendChild(body);
        feed.appendChild(card);
      });
    }

    // search filtering (simple client-side)
    function onSearch(){
      const q = searchInput.value.trim().toLowerCase();
      if(!q){
        renderFeed();
        return;
      }
      // filter sample posts by title or author
      const all = Object.values(samplePosts).flat();
      const filtered = all.filter(p => (p.title+p.author).toLowerCase().includes(q));
      feed.innerHTML = '';
      if(filtered.length === 0){
        feed.innerHTML = `<p style="padding:18px;color:${getComputedStyle(document.documentElement).getPropertyValue('--muted')};">Koi result nahi mila.</p>`;
        return;
      }
      filtered.forEach((p,i) => {
        const card = document.createElement('article');
        card.className = 'card';
        const img = document.createElement('img');
        img.src = `https://picsum.photos/seed/search${i}/900/600`;
        img.alt = p.title;
        card.appendChild(img);
        const body = document.createElement('div');
        body.className = 'card-body';
        body.innerHTML = `<div class="caption">${p.title}</div><div class="meta"><div>${p.author}</div><div>${p.time}</div></div>`;
        card.appendChild(body);
        feed.appendChild(card);
      });
    }

    // init
    renderMoodChips();
    renderFeed();

    // hook search
    searchInput.addEventListener('input', () => {
      // small debounce
      clearTimeout(window._searchTO);
      window._searchTO = setTimeout(onSearch, 250);
    });

    // optional: keyboard shortcuts for quick mood change (1..4)
    window.addEventListener('keydown', (e) => {
      if(e.key >= '1' && e.key <= '4'){
        const idx = parseInt(e.key,10) - 1;
        if(moods[idx]) {
          currentMood = moods[idx].id;
          renderMoodChips();
          renderFeed();
        }
      }
    });

    // make bottom nav clickable (demo)
    document.querySelectorAll('.nav-item').forEach(item=>{
      item.addEventListener('click', ()=>{
        const route = item.dataset.route;
        if(route === 'home'){
          // already home
          window.scrollTo({ top: 0, behavior:'smooth' });
        } else {
          alert('Route "'+route+'" clicked — aage ka kaam backend/route add karna hoga.');
        }
      });
    });

