// The existing #pageHome is the playable board. Leave it mounted and unchanged.
(() => {
  const root = document.documentElement
  if (root.classList.contains('kf-telegram-play')) return
  const get = id => document.getElementById(id)
  const originalLang = root.lang
  const originalDir = root.getAttribute('dir')
  const board = get('pageHome')
  const header = document.querySelector('header.topnav')
  const svg = path => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>'
  const menu = [
    ['navHome','خانه','M2 11 12 3l10 8M5 10v11h5v-7h4v7h5V10'],
    ['play','بازی','M7 6h10q4 0 5 12-1 4-6-2H8q-5 6-6 2Q3 6 7 6M6 11h4m-2-2v4m7-2h.1m2-2h.1'],
    ['navTraining','آموزش','m1 9 11-6 11 6-11 5zM5 12v5q7 6 14 0v-5m3-2v6'],
    ['navTable','رتبه‌بندی','M3 20V10h4v10zm7 0V4h4v16zm7 0v-8h4v8z'],
    ['navHonors','افتخارات','M6 3h12v5a6 6 0 0 1-12 0zM6 5H2q0 7 6 7m10-7h4q0 7-6 7m-4 2v6m-4 1h8'],
    ['navAdmin','مدیریت','M12 2 3 6q0 12 9 16 9-4 9-16z']
  ]
  const cards = [
    ['quickPlay','بازی سریع','شروع فوری یک بازی'],
    ['tournamentBtn','تورنمنت‌ها','شرکت در مسابقات آنلاین'],
    ['navTraining','آموزش','تقویت مهارت‌های شطرنج'],
    ['leagueBtn','لیگ رتبه‌بندی','صعود در جدول لیگ'],
    ['tactics','پازل‌های تاکتیکی','تمرین دفاع در وسط بازی'],
    ['navVip','تم‌ها و ظاهر','شخصی‌سازی محیط بازی']
  ]
  const brand = document.createElement('button')
  brand.className = 'kf-brand'
  brand.title = 'تغییر پوسته'
  brand.innerHTML = '<span>'+svg('M3 6l4 4 5-7 5 7 4-4-3 10H6zM6 19h12')+'K</span><strong>KINGSFALL<small>CHESS</small></strong>'
  brand.onclick = () => get('themeToggle').click()
  const nav = document.createElement('nav')
  nav.className = 'kf-menu'
  nav.lang = 'fa'
  nav.innerHTML = menu.map(([action,label,path]) =>
    '<button data-go="'+action+'" '+(action==='play'?'id="royalPlay"':'')+'>'+svg(path)+label+'</button>').join('')
  header.append(brand,nav)
  const landing = document.createElement('main')
  landing.id = 'royalHome'
  landing.dir = 'rtl'
  landing.lang = 'fa'
  landing.innerHTML = '<div id="royalStage" aria-label="تخته شطرنج سه‌بعدی"></div>'+
    [0,3].map(offset=>'<div class="kf-arc">'+
      cards.slice(offset,offset+3).map(([action,label,detail],index)=>{
        const i = offset + index
        return '<button class="kf-tile" data-go="'+action+'"><i style="background-position:'+i%3*50+'% '+(i<3?0:100)+'%"></i><b>'+label+'</b><small>'+detail+'</small></button>'
      }).join('')+'</div>').join('')+
    '<div class="kf-hint">'+svg('M9 12V4a2 2 0 0 1 4 0v6q1-3 3-1 2-1 3 1 3 0 3 3v3q0 4-4 6H9L3 14q-1-4 3-2l3 3')+'<span>برای چرخاندن تخته، آن را بکشید</span></div>'
  header.after(landing)
  const notice = document.createElement('div')
  notice.className = 'kf-notice'
  notice.setAttribute('role','status')
  landing.append(notice)
  let timer
  function notify(message){
    clearTimeout(timer)
    notice.textContent = message
    timer = setTimeout(()=>{ notice.textContent = '' },4000)
  }
  const stage = get('royalStage')
  let revision = 0, dispose, playing = false
  function stop(){
    revision++
    dispose?.()
    dispose = null
    stage.replaceChildren()
    landing.classList.remove('interactive')
  }
  async function start(){
    const current = ++revision
    const host = document.createElement('div')
    stage.replaceChildren(host)
    try {
      if(!window.WebGL2RenderingContext) return
      const scene = await import('./royal-scene.js')
      if(current !== revision) return
      const cleanup = await scene.mount(host)
      if(current !== revision) return cleanup()
      dispose = cleanup
      landing.classList.add('interactive')
    } catch (error) {
      host.remove()
      console.warn('Static chess view',error)
    }
  }
  function sync(){
    const active = document.querySelector('.page.active')
    const game = document.body.matches('.game-focus,.computer-mode,.online') ||
      root.classList.contains('kf-telegram-play') || board.classList.contains('kf-wc-event-home')
    if(active !== board) playing = false
    const mode = game || playing ? '' : active === board ? 'home' : 'inner'
    if(mode !== (root.dataset.royal || '')){
      stop()
      root.lang = mode ? 'fa' : originalLang
      if(mode) root.dir = 'rtl'
      else if(originalDir === null) root.removeAttribute('dir')
      else root.dir = originalDir
      if(mode) root.dataset.royal = mode
      else delete root.dataset.royal
      if(mode === 'home') start()
    }
    for(const button of nav.children){
      const target = get(button.dataset.go)
      button.classList.toggle('current',!!target?.classList.contains('active'))
      button.hidden = target?.hidden || false
    }
  }
  function toGame(){
    if(!board.classList.contains('active')) get('navHome').click()
    playing = true
    sync()
    window.scrollTo(0,0)
    window.dispatchEvent(new Event('resize'))
  }
  get('navHome').addEventListener('click',()=>{ playing = false; queueMicrotask(sync) })
  async function activate(event){
    const action = event.target.closest('[data-go]')?.dataset.go
    if(!action) return
    if(action === 'tournamentBtn'){
      get(action).click()
      if(!get('tournDialog').open) notify('اطلاعات تورنمنت فعلاً در دسترس نیست. کمی بعد دوباره تلاش کنید.')
      return
    }
    if(action === 'play' || action === 'quickPlay'){
      toGame()
      if(action === 'quickPlay') get(action).click()
      return
    }
    if(action === 'tactics'){
      get('navTraining').click()
      if(await window.kfEnsureTraining?.() && get('pageTraining').classList.contains('active')){
        window.kfTrainingOpenHub()
        document.querySelector('#kfTrainingLibrary .kf-tr-course')?.click()
        document.querySelector('#kfTrainingLibrary .kf-tr-repertoire:nth-child(3)')?.click()
      }
    } else get(action).click()
    window.scrollTo(0,0)
  }
  nav.onclick = landing.onclick = activate
  landing.addEventListener('touchstart',e=>e.stopPropagation(),{passive:true})
  stage.addEventListener('webglcontextlost',()=>landing.classList.remove('interactive'),true)
  const observer = new MutationObserver(sync)
  for(const node of [document.body,...document.querySelectorAll('.page'),get('navAdmin')])
    observer.observe(node,{attributes:true,attributeFilter:['class','hidden']})
  window.addEventListener('pagehide',stop)
  window.addEventListener('pageshow',e=>{if(e.persisted && root.dataset.royal==='home') start()})
  sync()
})()
