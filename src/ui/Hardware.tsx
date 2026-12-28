import type { ComponentType } from 'react'

// Moving along the binding edge shifts each hole down as well as to the right.
export const alongSpine = (x: number) => `translate(${x} ${x * 0.51})`

function WirePairs() {
  const wire = 'M32 94Q19 93 19 76C19 52 43 40 46 58l5 2.5C48 42.5 24 54.5 24 78.5q0 17 13 18'
  return Array.from({ length: 9 }, (_, i) => (
    <g key={i} transform={alongSpine(2 + i * 14.3)}>
      <path d="m40 58 6-3 10 5-6 3Z" fill="#18294b" />
      <path d={wire} strokeWidth="3.7" />
      <path d={wire} stroke="#e6efff" />
    </g>
  ))
}

function Comb() {
  return (
    <>
      <path d="M19 78l131 67q1 12 12 18L32 97Q21 92 19 78Z" fill="#303e63" />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={alongSpine(2 + i * 16)}>
          <path d="m39 59 6-3 13 7-6 3Z" fill="#102542" />
          <path d="M44 58Q42 40 28 54Q16 66 19 81l11 5.5Q27 72 39 60q14-14 16 3.5Z" fill="#334568" />
          <path d="M21 78q-1-14 10-24l7 3.5Q28 67 28 81" stroke="none" fill="#506484" />
          <path d="m22 66 9 4.5m-7-8 9 4.5" stroke="#a7bcd7" strokeWidth="1.2" />
        </g>
      ))}
      <path d="m24 88 127 65" stroke="#879ebc" strokeWidth="2" />
    </>
  )
}

function Discs() {
  return Array.from({ length: 6 }, (_, i) => (
    <g key={i} transform={alongSpine(5 + i * 22.8)}>
      <path d="M30 62l12-8 8 4-15 7Z" fill="#34296e" />
      <path d="M39 57C38 33 4 58 8 89Q11 108 29 101l1-7V61Z" fill="#c47c22" />
      <path d="M45 58C42 35 9 58 14 92q3 18 19 6l-3-3V62Z" fill="#ffd773" />
      <path d="M39 60C35 49 14 71 19 92q2 8 11 3V62Z" fill="#e7a038" stroke="#aa6416" strokeWidth="1.2" />
      <path d="M16 81q3-17 14-24" stroke="#fff6c7" strokeWidth="2.5" />
      <path d="M10 72q2-6 7-12" stroke="#ffde76" strokeWidth="2" />
    </g>
  ))
}

function SnapLoops() {
  return (
    <>
      <path d="m20 72 128 65v7L19 79Z" fill="#44587b" />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i} transform={alongSpine(2 + i * 10.5)}>
          <path d="m39 60 6-4 9 5-6 4Z" fill="#18294b" />
          <path d="M44 59Q42 49 31 54Q20 59 19 75l6 3q2-16 12-21 11-5 13 5Z" fill="#fff" />
          <path d="M19 75q0 15 12 17l4-2q-10-3-10-12Z" fill="#c4d1e2" />
          <path d="m18 72 8 4v5l-8-4Z" fill="#f6fbff" />
        </g>
      ))}
    </>
  )
}

function Rings() {
  const ring = 'M52 54C48 19 8 52 9 80Q10 108 31 96'
  return [8, 60, 112].map((x) => (
    <g key={x} transform={alongSpine(x)}>
      <ellipse cx="52" cy="54" rx="7" ry="4.5" fill="#18294b" />
      <path d={ring} strokeWidth="8" strokeLinecap="butt" />
      <path d={ring} stroke="#b4c5da" strokeWidth="5" strokeLinecap="butt" />
      <path d="M51 52C46 26 11 51 9 77m0 7q3 18 20 12" stroke="white" strokeWidth="1.9" />
      <path d="m7 70 6 2m-6 2 5 2m10-31 4 4" />
    </g>
  ))
}

function ThermalWrap() {
  return (
    <>
      <path d="m47 58 90-39 127 63-90 40Z" fill="#f3fffe" stroke="#42a8ad" />
      <path d="m81 60 60-26" stroke="#267f8c" strokeWidth="6" />
      <path d="m92 66 40-17m-33 21 26-11" stroke="#68b4bd" strokeWidth="2.5" />
      <path d="m136 113 86-38 30 15-85 38Z" fill="#97dbd8" stroke="none" />
      <path d="M33 61 138 15l131 67-105 46Z" fill="#c7f5fe" fillOpacity=".28" />
      <path d="m122 36 20-10 17 101-24-13Zm31-13 7 4 16 94-7 4Z" fill="white" opacity=".6" stroke="none" />
      <path d="M51 51 184 118l-18 9q-4 2-4 6v21L30 87V65q0-4 4-6Z" fill="#269497" />
      <path d="M33 61 165 128m-132-63 128 65" stroke="#8ddedb" strokeWidth="1.35" />
      <path d="m162 153 4-2.5v-21l18-8v-3l-19 9q-3 2-3 6Z" fill="#166d78" />
    </>
  )
}

function StuddedStrip() {
  return (
    <>
      <path d="m33 84 131 66 9-4v5l-9 4-132-67Z" fill="#213455" />
      <path d="m38 57 15-6 131 67v4l-14 6L38 61Z" fill="#1b2b49" />
      <path d="m38 57 15-6 131 67-14 6Z" fill="#415675" />
      <path d="m40 57 130 66" stroke="#a0b0cc" strokeWidth="1" />
      {Array.from({ length: 11 }, (_, i) => (
        <g key={i} transform={alongSpine(i * 12)}>
          <ellipse cx="51" cy="57" rx="3.2" ry="2.1" fill="#c0cde5" />
        </g>
      ))}
    </>
  )
}

function MetalChannel() {
  return (
    <>
      <path d="m55 51 132 67" stroke="#223c6f" strokeWidth="2.5" />
      <path d="m58 50 131 66" stroke="#b1c7eb" />
      <path d="m48 52 132 67-18 9-133-67Z" fill="#657795" />
      <path d="M29 61 162 128v37L29 98Z" fill="#293859" />
      <path d="m31 64 129 65v10L31 73Z" fill="#4e6281" stroke="none" />
      <path d="M31 69l129 65M30 62l131 66M30 95l131 66" stroke="#c8daed" strokeWidth="1.3" />
      <path d="m38 58 130 66" stroke="#adbeda" />
      <path d="m162 128 18-9v5l-13 6v28l13-6v5l-18 8Z" fill="#b1c5d8" />
    </>
  )
}

function SlideBar() {
  return (
    <>
      <path d="M48 52 181 119q-14 2-19 10-6 10 6 15L36 79Q19 74 25 63q6-9 23-11Z" fill="#284d76" />
      <path d="M28 62q3-5 12-7l131 66q-7 3-10 8Z" fill="#5484af" stroke="none" />
      <path d="m28 63 131 66m-126-70 131 66" stroke="#a4d1ed" strokeWidth="1.5" />
      <path d="M181 119q-14 2-19 10-7 14 6 15l11-4v-4q-15 7-13-3 2-7 15-9Z" fill="#82abca" />
    </>
  )
}

// The visible fasteners and the page stack must use the same thickness.
export const hardware: Partial<Record<string, { height: number; Fastener: ComponentType }>> = {
  'wire-o': { height: 32, Fastener: WirePairs },
  comb: { height: 32, Fastener: Comb },
  discbound: { height: 32, Fastener: Discs },
  snap: { height: 26, Fastener: SnapLoops },
  ring: { height: 32, Fastener: Rings },
  thermal: { height: 22, Fastener: ThermalWrap },
  strip: { height: 22, Fastener: StuddedStrip },
  channel: { height: 32, Fastener: MetalChannel },
  slide: { height: 14, Fastener: SlideBar },
}
