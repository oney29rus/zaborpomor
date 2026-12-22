function Panel({ width }: { width: number }) {
  return (
    <>
      <rect width={width} height="58" rx="1" fill="#195a46" />
      {Array.from({ length: Math.floor((width - 3) / 8) }, (_, i) => (
        <path key={i} d={`M${5 + i * 8} 3v52`} stroke="#41886a" strokeWidth="6" />
      ))}
      <path d={`M1 1H${width - 1}`} stroke="#84bc91" strokeWidth="2" />
    </>
  );
}

export function GateArt({ title }: { title: string }) {
  const swing = title.startsWith("Распаш");
  const door = title === "Калитка";
  const motor = title.startsWith("Автомат");
  const label = swing ? "Две створки открываются на петлях" : door
    ? "Отдельная калитка с ручкой" : motor ? "Ворота с пультом управления" : "Створка сдвигается вдоль забора";

  return (
    <svg viewBox="0 0 320 128" className="block w-full bg-[#e8f5ee]" role="img" aria-label={label}>
      <circle cx="252" cy="31" r="19" fill="#ffda81"/>
      <path d="M0 57Q50 18 121 52T320 37V105H0" fill="#b6daca"/>
      <path d="M109 76V44l43-30 43 30v32" fill="#fff9e7"/>
      <path d="M142 76V43l53-27 33 26v34" fill="#e0c497"/>
      <path d="m103 45 47-34h54l32 34h-57l-29-26-39 26Z" fill="#386454"/>
      <path d="M138 36h15v15h-15Z" fill="#97c9bd" stroke="white" strokeWidth="3"/>
      {[15,49,73,262,301].map((x,i) => (
        <path key={x} transform={`translate(${x} ${i%2 ? 24 : 7})`} d="M0 0l-14 29h7l-13 21h9l-14 24h50L11 50h9L7 29h7Z" fill={i%2 ? "#629f7a" : "#83b799"}/>
      ))}
      <path d="M0 85h320v43H0Z" fill="#c6e1b9"/>
      <path d="M102 78h117l77 50H24Z" fill="#e3e4d7"/>
      <path d="M0 95h320v5H0Z" fill="#133d32" opacity=".18"/>
      <g transform="translate(-5 40)"><Panel width={door ? 135 : 81}/></g>
      <g transform={`translate(${door ? 190 : 244} 40)`}><Panel width={door ? 135 : 81}/></g>
      {(door ? [125,185] : [71,239]).map(x=><rect key={x} x={x} y="35" width="10" height="66" rx="1" fill="#133f34"/>)}
      {door ? (
        <g transform="translate(136 40)">
          <Panel width={48}/>
          <path d="M41 24v11m0-9H31" stroke="#ffd070" strokeWidth="3" strokeLinecap="round"/>
        </g>
      ) : swing ? (
        <>
          <g transform="matrix(.75 .19 0 1 81 40)"><Panel width={76}/></g>
          <g transform="matrix(-.75 .19 0 1 239 40)"><Panel width={76}/></g>
          <g stroke="#124a35" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <path d="M124 104q-18 15-43 10l9-6m-9 6 7 8M196 104q18 15 43 10l-9-6m9 6-7 8"/>
          </g>
        </>
      ) : (
        <>
          <g transform="translate(137 42)"><Panel width={166}/></g>
          <path d="M133 102h175" stroke="#163f35" strokeWidth="3"/>
          <path d="M166 71h104m-12-11 12 11-12 11" fill="none" stroke="#ffdb81" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/>
          {motor && <g transform="translate(56 52) rotate(-16)">
            <rect width="36" height="63" rx="11" fill="white" stroke="#164334" strokeWidth="4"/>
            <circle cx="18" cy="18" r="8" fill="#138047"/><circle cx="18" cy="41" r="8" fill="#ffbf51"/>
          </g>}
        </>
      )}
    </svg>
  );
}
