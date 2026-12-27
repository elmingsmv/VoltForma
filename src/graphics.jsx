import React, { useId } from 'react'

const lines = {
  search: 'M20.5 20.5 16 16 M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0',
  heart: 'M12 20.5 4 13C-3 5.8 7 0 12 6.6 17 0 27 5.8 20 13Z',
  bag: 'M4.5 7.5h15l1 13h-17z M8.5 9V6a3.5 3.5 0 0 1 7 0v3',
  user: 'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4.5 21c0-8.5 15-8.5 15 0',
  plus: 'M5 12h14M12 5v14', minus: 'M5 12h14', x: 'M6 6l12 12M6 18 18 6',
  arrow: 'M4 12h16m-7-7 7 7-7 7', next: 'M9 5l7 7-7 7', prev: 'M15 5l-7 7 7 7',
  sort: 'M7 4v16m-4-4 4 4 4-4M17 20V4m-4 4 4-4 4 4',
  moon: 'M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  check: 'M4 12l5 5L20 6', grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  audio: 'M3 15v-3a9 9 0 0 1 18 0v3M3 14q0-2 2-2h2v8H5q-2 0-2-2zM21 14q0-2-2-2h-2v8h2q2 0 2-2z',
  phone: 'M7 2.5h10q1 0 1 1v17q0 1-1 1H7q-1 0-1-1v-17q0-1 1-1M11 18.5h2',
  laptop: 'M4 16V5h16v11M2 16h20l-1 3H3z',
  watch: 'M8 6l1-4h6l1 4m-8 12 1 4h6l1-4M9 6h6q3 0 3 3v6q0 3-3 3H9q-3 0-3-3V9q0-3 3-3M12 9v3l2 1',
  tv: 'M2 5h20v13H2zM8 21h8'
}

export function Icon({ name, size = 21, solid = false }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" fill={solid ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={lines[name]} /></svg>
}

export function DemoCard() {
  return <svg width="52" height="40" viewBox="0 0 52 40" aria-hidden="true">
    <rect x="6" y="3" width="44" height="28" rx="5" fill="#a4befb" transform="rotate(8 28 17)"/>
    <rect x="1" y="10" width="45" height="29" rx="5" fill="#284df5"/>
    <rect x="7" y="16" width="9" height="7" rx="2" fill="#c6fc93"/>
    <path d="M7 31h18m4 0h9" stroke="#f4f7ff" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>
}

function Headset({ paint }) {
  return <g transform="rotate(-19 160 145)">
    <path d="M54 167C12 -13 300 -33 265 171" fill="none" stroke={paint('edge')} strokeWidth="27" strokeLinecap="round"/>
    <path d="M53 164C9 -10 294 -38 265 156" fill="none" stroke={paint('shell')} strokeWidth="21" strokeLinecap="round"/>
    <path d="M44 123C48 1 241 -24 270 100" fill="none" stroke="white" opacity=".47" strokeWidth="2.5"/>
    <path d="M46 133l12 48m211-48-13 44" stroke={paint('steel')} strokeWidth="15"/>
    <g transform="rotate(-15 87 197)">
      <rect x="32" y="143" width="77" height="116" rx="37" fill={paint('shell')}/>
      <ellipse cx="100" cy="201" rx="41" ry="63" fill={paint('edge')}/>
      <ellipse cx="107" cy="200" rx="32" ry="56" fill={paint('shell')}/>
      <ellipse cx="111" cy="201" rx="19" ry="38" fill={paint('well')}/>
    </g>
    <g transform="rotate(18 225 204)">
      <rect x="169" y="136" width="89" height="135" rx="44" fill={paint('edge')}/>
      <ellipse cx="206" cy="204" rx="42" ry="65" fill={paint('shell')}/>
      <rect x="196" y="137" width="93" height="130" rx="46" fill={paint('edge')}/>
      <ellipse cx="247" cy="201" rx="49" ry="63" fill={paint('shell')} stroke="#ffffff55" strokeWidth="1.3"/>
      <ellipse cx="249" cy="201" rx="40" ry="54" fill={paint('face')}/>
      <path d="M232 191l15 25 17-32-9 2-9 17-6-13z" fill="white" opacity=".82"/>
      <path d="M213 238l6 8" stroke="#101627" strokeWidth="4" strokeLinecap="round"/>
    </g>
  </g>
}

function Phone({ paint }) {
  return <g transform="rotate(12 160 150)">
    <rect x="144" y="23" width="116" height="237" rx="21" fill={paint('steel')}/>
    <rect x="148" y="26" width="109" height="231" rx="19" fill="#101422"/>
    <rect x="153" y="31" width="99" height="221" rx="15" fill={paint('shell')}/>
    <path d="M153 234Q251 203 252 78V168Q228 231 153 234" fill="#ffffff55"/>
    <circle cx="202" cy="39" r="4" fill="#121622"/>
    <g transform="rotate(-21 116 159)">
      <rect x="61" y="40" width="118" height="232" rx="21" fill={paint('edge')}/>
      <rect x="59" y="39" width="114" height="230" rx="19" fill={paint('face')} stroke="#ffffff99" strokeWidth="2"/>
      <rect x="68" y="48" width="50" height="83" rx="22" fill={paint('shell')}/>
      {[70,107].map(y => <g key={y}>
        <circle cx="92" cy={y} r="17" fill="#151826" stroke={paint('steel')} strokeWidth="3"/>
        <circle cx="92" cy={y} r="10" fill="#303853"/><circle cx="94" cy={y+1} r="6" fill="#070f22"/><circle cx="89" cy={y-4} r="3" fill="#b9dcff"/>
      </g>)}
      <circle cx="130" cy="68" r="6" fill="#fffadc"/>
      <path d="M102 155l12 20 15-28" fill="none" stroke="#ffffffaa" strokeWidth="6"/>
    </g>
  </g>
}

function Watch({ paint }) {
  return <g transform="rotate(19 160 145)">
    <rect x="103" y="6" width="112" height="280" rx="38" fill={paint('shell')}/>
    {[25,40,245,260].map(y => <path key={y} d={'M125 '+y+'h68'} stroke="#fff" opacity=".16" strokeWidth="4" strokeLinecap="round"/>)}
    <rect x="231" y="103" width="16" height="34" rx="6" fill={paint('edge')}/>
    <rect x="82" y="57" width="155" height="176" rx="44" fill={paint('steel')}/>
    <rect x="85" y="59" width="148" height="171" rx="42" fill={paint('edge')}/>
    <rect x="91" y="65" width="136" height="158" rx="38" fill="#101423"/>
    {Array.from({length: 12}, (_, i) => <path key={i} transform={'rotate('+i*30+' 159 144)'} d="M159 87v7" stroke="#8694a4" strokeWidth="3"/>)}
    <path d="M125 175a46 46 0 1 1 74-8" fill="none" stroke="#b9fe7c" strokeWidth="8" strokeLinecap="round"/>
    <path d="M137 125l22 19 24-28" fill="none" stroke="white" strokeLinecap="round" strokeWidth="6"/>
    <path d="M159 144l25 18" stroke="#ff735c" strokeWidth="2"/>
    <circle cx="159" cy="144" r="5" fill="white"/>
  </g>
}

function Display({ paint, tv }) {
  return <g transform={tv ? 'translate(0 4)' : 'translate(17 12) scale(.9)'}>
    {tv && <path d="M61 210l-21 32m218-32 21 32" stroke={paint('edge')} strokeWidth="9"/>}
    <rect x="14" y="44" width="292" height="184" rx={tv ? 4 : 13} fill={paint('steel')}/>
    <rect x="16" y="46" width="288" height="180" rx={tv ? 3 : 11} fill="#121525"/>
    <svg x="22" y="52" width="276" height="166" viewBox="0 0 276 166" overflow="hidden">
      <rect width="276" height="166" fill={paint('sky')}/>
      <circle cx="183" cy="69" r="42" fill={tv ? '#fff6bc' : '#d4faff'}/>
      {['#8575ef','#4e51c2','#292e81','#16194e'].map((c,i) =>
        <path key={c} transform={'translate(0 '+ i*20 +')'} d={i%2 ? 'M0 100Q40 56 133 92T276 52V170H0Z' : 'M0 58Q55 111 153 84T276 70V170H0Z'} fill={c}/>)}
    </svg>
    {!tv && <>
      <path d="M14 226H306L335 248Q336 256 319 257H1Q-15 256-15 248Z" fill={paint('steel')}/>
      <path d="M16 226H304L335 248H-15Z" fill={paint('face')}/>
      <path d="M130 248h60l-5 4h-50z" fill="#464e64"/>
    </>}
  </g>
}

export function Art({ product }) {
  const prefix = useId().replaceAll(':','')
  const paint = name => 'url(#' + prefix + name + ')'
  const gradients = {
    shell: [['#ffffff',.66],[product.tint,1],['#0b163e',.68],[product.tint,1]],
    face: [['#ffffff',.62],[product.tint,1],['#091548',.34]],
    edge: [['#121733',.45],[product.tint,1],['#0c122c',.82]],
    steel: [['#485064',1],['#e8f1ff',1],['#485064',1],['#a7b4cc',1]],
    sky: [[product.type === 'tv' ? '#ff7954' : '#1744e9',1],['#97b6ff',1],['#ffd5ac',1]]
  }
  return <svg className="art" viewBox="0 0 320 294" aria-hidden="true" style={{ color: product.tint }}>
    <defs>
      {Object.entries(gradients).map(([name, stops]) =>
        <linearGradient key={name} id={prefix+name} x2={name === 'steel' ? '10%' : '86%'} y2="94%">
          {stops.map(([color,weight],i) => <stop key={i} offset={i/(stops.length-1)}
            stopColor={'color-mix(in srgb, '+color+' '+weight*100+'%, '+product.tint+')'}/>)}
        </linearGradient>)}
      <radialGradient id={prefix+'well'}><stop stopColor="#0e132a"/><stop offset="1" stopColor={product.tint}/></radialGradient>
    </defs>
    <g fill="currentColor">
      {product.type === 'audio' ? <Headset paint={paint}/> :
        product.type === 'phone' ? <Phone paint={paint}/> :
        product.type === 'watch' ? <Watch paint={paint}/> :
        <Display paint={paint} tv={product.type === 'tv'}/>}
    </g>
  </svg>
}
