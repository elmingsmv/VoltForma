import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { products, groups, slides } from './catalog'
import { Art, DemoCard, Icon } from './graphics'
import './style.css'

const find = id => products.find(item => item.id === id)
const money = n => n.toLocaleString('en-US').replaceAll(',', ' ') + ' ₼'
const cartKey = 'voltforma.demo.cart'
const normalize = text => text.toLowerCase().replaceAll('ı','i').replaceAll('i̇','i').trim()
const roles = { shopper: 'Alıcı', admin: 'Admin' }

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey))
    return Object.fromEntries(products.flatMap(({ id }) => {
      const n = saved?.[id]
      return Number.isInteger(n) && n >= 1 && n <= 99 ? [[id,n]] : []
    }))
  } catch { return {} }
}

function Action({ icon, label, badge, solid, ...props }) {
  return <button type="button" className="action" aria-label={label} title={label} {...props}>
    <Icon name={icon} solid={solid}/>
    {badge > 0 && <sup>{badge}</sup>}
  </button>
}

function Price({ item }) {
  return <div className="price">{money(item.price)} {item.old > 0 && <del>{money(item.old)}</del>}</div>
}

function Banner({ view }) {
  const [page, setPage] = useState(0)
  const [id, headline, caption, shade] = slides[page]
  const item = find(id)
  return <section className="banner" aria-label="Önə çıxanlar" style={{ '--shade': shade }}>
    <div className="orbit"><i/><i/><i/></div>
    <div className="hero-art" key={id}><Art product={item}/></div>
    <div className="copy" aria-live="polite">
      <div className="eyebrow"><span/> {item.name}</div>
      <h1>{headline}<em>.</em></h1>
      <p>{caption}</p>
      <button className="primary" onClick={() => view(id)}>Məhsula bax <Icon name="arrow" size={18}/></button>
    </div>
    <div className="slide-nav">
      <Action label="Əvvəlki slayd" icon="prev" onClick={() => setPage((page+slides.length-1)%slides.length)}/>
      {slides.map(([key],i) => <button key={key} aria-label={'Slayd '+(i+1)} aria-pressed={i===page} onClick={() => setPage(i)}/>)}
      <Action label="Növbəti slayd" icon="next" onClick={() => setPage((page+1)%slides.length)}/>
    </div>
  </section>
}

function Counter({ value, change }) {
  return <div className="counter">
    <Action label="Azalt" icon="minus" disabled={value <= 1} onClick={() => change(value-1)}/>
    <output>{value}</output>
    <Action label="Artır" icon="plus" disabled={value >= 99} onClick={() => change(value+1)}/>
  </div>
}

function Panel({ title, close, children, wide }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={ref} className={wide ? 'wide' : ''} aria-labelledby="panel-title"
    onCancel={close} onClick={e => { if (e.target === ref.current) close() }}>
    <div className="sheet">
      <div className="line"><h2 id="panel-title">{title}</h2><Action icon="x" label="Bağla" onClick={close}/></div>
      {children}
    </div>
  </dialog>
}

function Admin() {
  const [tab, select] = useState('Xülasə')
  const sales = [12, 19, 15, 24, 32, 29, 21]
  return <>
    <p className="quiet">Lokal demo · Yalnız baxış · Nümunə göstəricilər</p>
    <div className="tabs">
      {['Xülasə','Kataloq','Rollar'].map(name => <button key={name} aria-pressed={tab===name} onClick={() => select(name)}>{name}</button>)}
    </div>
    {tab === 'Xülasə' && <div className="report">
      <h3>Həftəlik sifarişlər</h3>
      <strong>{sales.reduce((a,b) => a+b)} ədəd</strong>
      <div className="bars">{sales.map((n,i) => <div key={i}>
        {n}<i style={{height:n*3}}/>{['B.e.','Ç.a.','Ç.','C.a.','C.','Ş.','B.'][i]}
      </div>)}</div>
    </div>}
    {tab === 'Kataloq' && products.map(item => <div className="row" key={item.id}>
      <Art product={item}/><div className="grow">{item.name}<small>{groups[item.type]}</small></div>{money(item.price)}
    </div>)}
    {tab === 'Rollar' && Object.values(roles).map(name => <div className="row" key={name}>
      <span className="avatar"><Icon name="user"/></span>Demo · {name}
    </div>)}
  </>
}

function Shop() {
  const [query, search] = useState('')
  const [group, filter] = useState('all')
  const [order, sort] = useState('default')
  const [dark, setDark] = useState(false)
  const [favorites, save] = useState([])
  const [cart, setCart] = useState(loadCart)
  const [role, setRole] = useState(null)
  const [panel, open] = useState('')
  const [qty, setQty] = useState(1)
  const [notice, alert] = useState('')
  const [storage, setStorage] = useState(true)
  const catalog = useRef(null)
  const timer = useRef()
  const selected = find(panel)
  const keys = Object.keys(cart)
  const total = keys.reduce((sum,id) => sum + find(id).price * cart[id], 0)
  const count = Object.values(cart).reduce((sum,n) => sum+n, 0)

  function notify(message) {
    clearTimeout(timer.current)
    alert(message)
    timer.current = setTimeout(() => alert(''), 1850)
  }
  function view(id) {
    setQty(1)
    open(id)
  }
  function update(id, n) {
    const next = { ...cart }
    if (n > 0) next[id] = Math.min(99,n)
    else delete next[id]
    setCart(next)
    try {
      if (Object.keys(next).length) localStorage.setItem(cartKey, JSON.stringify(next))
      else localStorage.removeItem(cartKey)
    } catch { setStorage(false) }
  }
  function add(item, n=1) {
    const amount = (cart[item.id] || 0) + n
    update(item.id, amount)
    open('')
    notify(amount > 99 ? 'Maksimum say 99-dur' : item.name+' səbətə əlavə edildi')
  }
  function favorite(item) {
    const active = favorites.includes(item.id)
    return <Action icon="heart" label={item.name + (active ? ' — favoritlərdən sil' : ' — favoritlərə əlavə et')}
      aria-pressed={active} solid={active}
      onClick={() => save(active ? favorites.filter(id => id!==item.id) : [...favorites, item.id])}/>
  }
  function reset() {
    search('')
    filter('all')
    sort('default')
    open('')
    window.scrollTo(0,0)
  }

  const list = products.filter(item => (group==='all' || item.type===group) &&
    normalize([item.name, groups[item.type], item.color].join(' ')).includes(normalize(query)))
  if (order !== 'default') list.sort((a,b) => (order==='asc' ? 1 : -1)*(a.price-b.price))

  return <div className={dark ? 'site dark' : 'site'}>
    <header><div className="wrap top">
      <button className="wordmark" onClick={reset}><img src="/mark.svg" alt=""/>VoltForma</button>
      <form role="search" onSubmit={e => { e.preventDefault(); catalog.current.scrollIntoView() }}>
        <Icon name="search"/>
        <input aria-label="Axtarış" placeholder="Məhsul axtar..." value={query}
          onChange={e => { search(e.target.value); filter('all') }} />
        {query && <Action label="Təmizlə" icon="x" onClick={() => search('')}/>}
      </form>
      <div className="tools">
        <Action icon={dark?'sun':'moon'} label="Rəng rejimi" onClick={() => setDark(!dark)}/>
        <Action icon="heart" label="Favoritlər" badge={favorites.length} onClick={() => open('favorites')}/>
        <Action icon="bag" label="Səbət" badge={count} onClick={() => open('cart')}/>
        <button className="profile" onClick={() => open('account')} aria-label="Demo hesabı"><Icon name="user"/><span>{roles[role] || 'Demo giriş'}</span></button>
      </div>
    </div></header>
    <main className="wrap">
      {!query && <Banner view={view}/>}
      <section className="catalog" ref={catalog}>
        <div className="line">
          <h2>{query ? 'Axtarış nəticələri' : 'Məhsullar'} <span>{list.length}</span></h2>
          <label className="sort"><Icon name="sort" size={17}/>
            <select value={order} aria-label="Sıralama" onChange={e => sort(e.target.value)}>
              <option value="default">Tövsiyə edilən</option>
              <option value="asc">Əvvəlcə ucuz</option>
              <option value="desc">Əvvəlcə baha</option>
            </select>
          </label>
        </div>
        <div className="tabs" aria-label="Kateqoriyalar">
          {Object.entries({all:'Hamısı', ...groups}).map(([key,title]) =>
            <button key={key} aria-pressed={group===key} onClick={() => filter(key)}>
              <Icon name={key==='all'?'grid':key} size={18}/>{title}
            </button>)}
        </div>
        <div className="products">
          {list.map(item => <article key={item.id}>
            <div className="picture">
              <button className="show" aria-label={item.name} onClick={() => view(item.id)}><Art product={item}/></button>
              {!!item.old && <span className="sale">−{Math.round((1-item.price/item.old)*100)}%</span>}
              {favorite(item)}
            </div>
            <div className="info">
              <small>{groups[item.type]} · {item.color}</small>
              <h3><button onClick={() => view(item.id)}>{item.name}</button></h3>
              <div className="line">
                <Price item={item}/>
                <Action icon="plus" label={item.name+' — səbətə əlavə et'} onClick={() => add(item)}/>
              </div>
            </div>
          </article>)}
        </div>
        {!list.length && <div className="empty">Məhsul tapılmadı.<button className="primary" onClick={reset}>Kataloqa qayıt</button></div>}
      </section>
    </main>
    <footer><div className="wrap line"><span>VoltForma · Portfolio demosu</span>
      <button onClick={() => open('about')}>Demo haqqında</button>
      <a href="/notices.txt">Lisenziyalar</a>
    </div></footer>
    <div role="status" className={notice ? 'toast' : ''}>{notice}</div>

    {panel && <Panel key={panel} title={selected?.name || ({
      favorites:'Favoritlər', cart:'Səbət', account:'Demo hesabı', admin:'Admin paneli', about:'Demo haqqında'
    })[panel]} close={() => open('')} wide={!!selected || panel==='admin'}>
      {selected && <div className="detail">
        <div className="picture"><Art product={selected}/>{favorite(selected)}</div>
        <div>
          <p className="quiet">{groups[selected.type]} · {selected.color}</p>
          <Price item={selected}/>
          <dl>{selected.specs.map(([label,value]) => <div className="line" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <div className="line"><Counter value={qty} change={setQty}/><strong>{money(selected.price*qty)}</strong></div>
          <button className="primary full" onClick={() => add(selected,qty)}><Icon name="bag"/>Səbətə əlavə et</button>
        </div>
      </div>}
      {['favorites','cart'].includes(panel) && <>
        {(panel==='cart' ? keys : favorites).map(id => {
          const item = find(id)
          return <div className="row" key={id}>
            <button onClick={() => view(id)} aria-label={item.name}><Art product={item}/></button>
            <div className="grow">
              <button onClick={() => view(id)}>{item.name}</button>
              <small>{money(item.price*(panel==='cart'?cart[id]:1))}</small>
              {panel==='cart' && <Counter value={cart[id]} change={n => update(id,n)}/>}
            </div>
            {panel==='cart' ? <Action label="Sil" icon="x" onClick={() => update(id,0)}/> : favorite(item)}
          </div>
        })}
        {(panel==='cart' ? !count : !favorites.length) && <div className="empty">
          <Icon name={panel==='cart'?'bag':'heart'} size={36}/>Hələ məhsul yoxdur
          <button className="primary" onClick={() => open('')}>Alışa davam et</button>
        </div>}
        {panel==='cart' && count>0 && <>
          <div className="line sum">Yekun ({count})<strong>{money(total)}</strong></div>
          <div className="row quiet"><DemoCard/>Demo səbət · Real sifariş və ödəniş yoxdur.</div>
        </>}
        {!storage && <p>Yaddaş bağlıdır. Dəyişikliklər yalnız bu səhifədə qalır.</p>}
      </>}
      {panel==='account' && <div className="account">
        <span className="avatar"><Icon name="user" size={30}/></span>
        <h3>{role ? roles[role] : 'Demo rolunu seç'}</h3>
        <p className="quiet">Şifrə və qeydiyyat tələb olunmur. Səhifəni yenilədikdə demo sessiyası bitir.</p>
        {!role && <button className="primary" onClick={() => { setRole('shopper'); open(''); notify('Alıcı rejimi aktivdir') }}>Alıcı kimi davam et</button>}
        {role!=='shopper' && <button className="secondary" onClick={() => { setRole('admin'); open('admin') }}>Admin panelinə bax</button>}
        {role && <button className="secondary" onClick={() => { setRole(null); open('') }}>Çıxış</button>}
      </div>}
      {panel==='admin' && role==='admin' && <Admin/>}
      {panel==='about' && <p className="quiet">Bu, lokal mağaza demosudur. Məhsullar, qiymətlər və statistika nümunədir. Yalnız səbətdəki məhsul kodları və sayları brauzerdə saxlanılır. Favoritlər və demo rolu səhifə yenilənəndə silinir.</p>}
    </Panel>}
  </div>
}

createRoot(document.getElementById('store')).render(<Shop/>)
