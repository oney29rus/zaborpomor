const drawings = {
  privacy: (
    <>
      <path d="M5 34Q36-5 67 34 36 73 5 34Z" fill="white"/>
      <circle cx="36" cy="34" r="13" fill="#8bd4a7"/>
      <circle cx="36" cy="34" r="6" fill="#104b36"/>
      <path d="M12 9l48 50" stroke="white" strokeWidth="9"/>
      <path d="M12 9l48 50" strokeWidth="5"/>
    </>
  ),
  house: (
    <>
      <path d="M14 56V29l22-19 22 19v27Z" fill="#fff"/>
      <path d="m7 30 29-24 29 24-4 5L36 15 11 35Z" fill="#ffca63"/>
      <path d="M30 32h12v12H30Z" fill="#98dabc"/>
      {[8,20,32,44,56].map(x=><path key={x} d={`M${x} 60V48l4-4 4 4v12Z`} fill="#68b48b"/>)}
    </>
  ),
  colors: (
    <>
      {["#384555","#af613e","#168254","#ffcb64"].map((fill,i)=>(
        <g key={fill} transform={`rotate(${i*28} 18 52)`}>
          <rect x="10" y="6" width="16" height="54" rx="4" fill={fill}/>
          <path d="M11 21h14m-14 13h14" stroke="#fff" strokeWidth="1.5"/>
        </g>
      ))}
      <circle cx="18" cy="52" r="3" fill="white"/>
    </>
  ),
  wind: (
    <>
      <circle cx="48" cy="19" r="13" fill="#ffca63"/>
      <path d="M7 27h21a8 8 0 1 0-8-8M11 37h45a8 8 0 1 0-4-15M7 47h29a8 8 0 1 1-8 8" fill="none" strokeWidth="4"/>
    </>
  ),
  fence: (
    <>
      <path d="M7 28h58v6H7Zm0 16h58v6H7Z" fill="#ffca63"/>
      {[10,24,38,52].map(x=><path key={x} d={`M${x} 57V19l5-6 5 6v38Z`} fill="#8dd3a8"/>)}
    </>
  ),
  factory: (
    <>
      <path d="M51 35V12h9l2 35" fill="#6fba94" />
      <path d="M51 18h9" />
      <path d="M10 58V32l17-10v11l18-11v12l20-10v34Z" fill="#fff" />
      <path d="M16 40h9v6h-9zm15 0h9v6h-9z" fill="#ffca63" />
      <path d="M46 58V40h13v18" fill="#24915a" />
      <path d="M47 46h11M47 51h11M6 58h63" />
      <path d="M54 7c4-5 8 1 13-4" stroke="#61a887" />
    </>
  ),
  crew: (
    <>
      <path d="M15 46V33l23-17 22 16v15" fill="#fff" />
      <path d="m9 36 29-23 28 23" strokeWidth="5" />
      <path d="M31 29h13v13H31Z" fill="#97d4af" />
      <path d="M10 53q0-19 22-22h10q21 3 21 22Z" fill="#ffcb64" />
      <path d="m31 47-2-15q7-5 15 0l-2 15" fill="#ffdf8a" />
      <path d="M20 44v7m33-7v7" />
      <rect x="6" y="51" width="61" height="8" rx="4" fill="#ffb341" />
    </>
  ),
  estimate: (
    <>
      <rect x="14" y="10" width="40" height="52" rx="5" fill="#65b589" />
      <path d="M19 16h30v40H19Z" fill="white" />
      <rect x="25" y="7" width="18" height="11" rx="3" fill="#ffca63" />
      <path d="m24 28 2 2 4-5m-6 14 2 2 4-5m5-8h8m-8 11h5M24 49h10" />
      <circle cx="53" cy="48" r="14" fill="#137647" />
      <path d="M50 56V40h5a4.5 4.5 0 0 1 0 9h-8m0 4h9" stroke="white" />
    </>
  ),
  soil: (
    <>
      <path d="M6 36h60v23H6Z" fill="#ffe0a4" stroke="none" />
      <path d="M6 46q13-6 27 0t33-1v14H6Z" fill="#e5ae68" stroke="none" />
      <path d="M14 15h37v17H14Z" fill="#86cfa4" />
      <path d="M25 15v17m8-17v17m8-17v17" stroke="#32855e" />
      <path d="M12 10h7v44h-7zm34 0h7v44h-7z" fill="#176645" />
      <path d="M5 36h62m-41 6h2m9 9h2m19-9h2M60 27l4-7m-5 8-1-5" />
      <path d="M25 9h15m-12-3-3 3 3 3m9-6 3 3-3 3" stroke="#258452" />
    </>
  ),
  request: (
    <>
      <rect x="12" y="6" width="32" height="56" rx="6" fill="white"/>
      <path d="M13 15h30M13 53h30M25 57.5h6" />
      <path d="M34 18h26q6 0 6 6v13q0 6-6 6H47l-10 8v-8h-3q-6 0-6-6V24q0-6 6-6Z" fill="#ffcb64"/>
      <path d="M38 31h.1m9 0h.1m9 0h.1" strokeWidth="4" strokeLinecap="round"/>
    </>
  ),
  measure: (
    <>
      <path d="M9 46h53v11H9Z" fill="#ffcc62"/>
      <path d="M15 47v5m6-5v3m6-3v5m6-5v3m6-3v5M8 44v16" />
      <path d="M26 32q0-20 20-20t20 20v18q0 7-7 7H42v-9H26Z" fill="#55b584"/>
      <circle cx="46" cy="31" r="12" fill="#fff"/>
      <circle cx="46" cy="31" r="5" fill="#ffcb64"/>
      <path d="M31 15l-4-4-6 7 5 4" fill="#ffcb64"/>
    </>
  ),
  supply: (
    <>
      <path d="m9 21 27-12 27 12v28L36 62 9 49Z" fill="#ffda8a"/>
      <path d="M36 34v28l27-13V21Z" fill="#efad45"/>
      <path d="m9 21 27 13 27-13"/>
      <path d="m20 16 27 13v12l8-4V25L28 13Z" fill="#fff"/>
      <path d="m16 43 11 5m-11-11 6 3"/>
    </>
  ),
  done: (
    <>
      <path d="M7 31h48v21H7Z" fill="#fff"/>
      {[10,23,36,49].map(x => <path key={x} d={`M${x} 59V20l4-5 4 5v39Z`} fill="#8cd4a4"/>)}
      <circle cx="51" cy="23" r="16" fill="#147747"/>
      <path d="m43 23 5 5 11-11" stroke="white" strokeWidth="3.5"/>
    </>
  ),
  shield: (
    <>
      <path d="M36 6q12 8 24 9v17q0 19-24 30Q12 51 12 32V15q12-1 24-9Z" fill="#88d6a6"/>
      <path d="M36 14q8 5 17 6v12q0 14-17 22-17-8-17-22V20q9-1 17-6Z" fill="white"/>
      <path d="m26 32 7 7 13-14" stroke="#147747" strokeWidth="4"/>
    </>
  ),
  fastener: (
    <>
      <path d="m14 47 30-30 11 11-30 30-15 4Z" fill="#b0dec6"/>
      <path d="m15 47 15 4m-9-10 15 4m-9-10 15 4m-9-10 15 4"/>
      <path d="M36 14 45 5l22 22-9 9Z" fill="#ffcb64"/>
      <path d="m46 14 12 12"/>
    </>
  ),
};

export type Illustration = keyof typeof drawings;

export function SpotArt({ name, small = false }: { name: Illustration; small?: boolean }) {
  return (
      <svg
        viewBox="0 0 72 68" fill="none" stroke="#104b36" strokeWidth="2.3"
        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
        className={`shrink-0 rounded-2xl bg-[#eaf7ee] p-1.5 ${small ? "size-12" : "size-[clamp(3.25rem,16vw,4.5rem)] sm:size-[4.5rem]"}`}
      >
        {drawings[name]}
      </svg>
  );
}
