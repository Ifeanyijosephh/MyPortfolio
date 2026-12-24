export default function Computer() {
  return (
    <svg className="computer" aria-hidden="true" viewBox="0 0 570 470" fill="#dcf2ff" stroke="#07132e" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <pattern id="shade" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)">
          <path d="M1 0v5" strokeWidth="1.5" />
        </pattern>
        <pattern id="print" width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="#07132e" stroke="none" />
        </pattern>
        <path id="star" d="M0 -22 Q2 -2 16 0 Q2 2 0 22 Q-2 2 -16 0 Q-2 -2 0 -22Z" />
      </defs>
      <circle className="halo" cx="289" cy="236" r="196" fill="#2462ff" stroke="none"/>
      <g fill="#07132e">
        <use className="spark" href="#star" x="100" y="105" />
        <use className="spark" href="#star" x="472" y="220" />
        <ellipse cx="287" cy="390" rx="237" ry="18" />
      </g>
      <use className="spark" href="#star" x="451" y="70" />
      <path stroke="#72e6ff" d="M65 129v22m-10-11h20M489 97v16m-8-8h16M180 44l-8-19m-11 36-19-13m327 104 21-9m-21 27 28 2" />
      {/* Cables */}
      <path stroke="#709bff" d="M390 325C554 378 552 266 505 286S549 405 437 409M151 313C12 293 73 405 172 401" fill="none" strokeWidth="5"/>
      <g transform="translate(143 88) skewY(4)">
        <path d="M12 237v41l211 4 57-34v-46Z" fill="#07132e"/>
        <path d="M8 1 69-30Q74-33 85-32L273-30Q294-30 294-9L291 199Q291 215 279 222L218 257Z" fill="#6f94f8"/>
        <path d="M217 24 291-20 291 199Q291 215 279 222L218 257Z" fill="url(#shade)" stroke="none"/>
        <path d="M218 4 282-28M223 40l69-41" strokeWidth="2"/>
        {Array.from({length: 9}, (_,i) => <path key={i} d={`M${238+i*5.6} ${190-i*3}v36`} strokeWidth="3.5"/>)}
        <rect width="228" height="262" rx="16"/>
        <path d="M7 245q0 11 13 11h187q14 0 14-13" fill="none" strokeWidth="1.5"/>
        <rect x="17" y="18" width="194" height="168" rx="18" fill="#82b6ff"/>
        <path d="M22 25 39 43M204 25 185 45M23 179l16-19M205 179l-15-17" />
        <path d="M40 36Q115 26 187 36Q199 38 199 53Q205 114 198 155Q196 169 180 170Q107 177 46 170Q31 169 30 154Q24 102 30 50Q31 38 40 36Z" fill="#07132e"/>
        <path d="M40 79l1-21q0-11 11-12l29-2" stroke="#dcf2ff" strokeWidth="2" fill="none"/>
        <g fill="#36ecff" stroke="none">
          <path className="eyes" d="M82 72h14v29H82zM133 72h14v29h-14z"/>
          <path d="M70 112h11v11h11v10h45v-10h11v-11h11v12h-10v10h-11v10H91v-10H80v-10H70z"/>
        </g>
        <rect x="20" y="209" width="35" height="30" rx="5" fill="#2462ff"/>
        <path d="m28 218 6 5-6 5m10 0h8" fill="none" strokeWidth="2.5"/>
        <rect x="117" y="210" width="88" height="6" rx="3" fill="#07132e"/>
        <circle cx="199" cy="231" r="4" fill="#2462ff" strokeWidth="2"/>
      </g>
      {/* Keyboard */}
      <g transform="translate(147 362) rotate(4)">
        <path d="M0 0h222l-35 54v11H-40V53Z" fill="#739ce9"/>
        <path d="M222 0v14l-35 51V54Z" fill="url(#shade)"/>
        <path d="M0 0h222l-35 54H-40Z"/>
        <g transform="skewX(-36) translate(9 6)" strokeWidth="2.2">
          {[0,1,2,3].map(row => <g key={row} transform={`translate(0 ${row*11})`}>
            {Array.from({length:14},(_,i) => row===3 && i>2 && i<10 ? null :
              <rect key={i} x={i*14.7} width={row===3 && i===2 ? 116 : 13} height="8.5" rx="1" fill={i===13 || (!row && !i) ? '#2462ff' : '#dcf2ff'}/>)}
          </g>)}
        </g>
      </g>
      {/* Mug and mouse */}
      <path d="M66 320c-57-18-48 54 0 47v-13c-33 3-34-33 0-20Z"/>
      <path d="M57 310l5 62q2 23 39 22t37-22l4-62Z"/>
      <path d="M115 319v72q22-4 23-19l4-62Z" fill="url(#print)" stroke="none"/>
      <ellipse cx="99.5" cy="310" rx="42.5" ry="11"/>
      <ellipse cx="99" cy="313" rx="32" ry="6" fill="#07132e"/>
      <path className="steam" d="M84 288c12-19-22-19-3-43m24 41c22-24-20-27 3-60" fill="none"/>
      <path d="M80 341l-8 7 8 7m23-14 8 7-8 7m-8-17-8 21" fill="none"/>
      <g transform="translate(367 394) rotate(-10)">
        <path d="M0 26C1-10 74-16 86 22 93 49 0 49 0 26Z"/>
        <path d="M1 25q48 24 84-6M36 2q21 3 23 30M15 15l60-6" fill="none" strokeWidth="2"/>
      </g>
      <path d="M34 402h48m-15 8h24m377-12h62m-55 10h23" strokeWidth="2"/>
    </svg>
  )
}
