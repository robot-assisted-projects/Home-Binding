import { alongSpine, type hardware } from './Hardware'

// A local coordinate system puts the four folds on horizontal rows.
const spine = 'matrix(1 .505 0 1 32 66)'

function Signatures() {
  return (
    <g transform={spine}>
      {[0, 7, 14, 21].map((y) => (
        <g key={y} transform={`translate(0 ${y})`}>
          <path d="M2 0q-6 3.5 0 7h130q-6-3.5 0-7Z" fill="#fffaf1" strokeWidth="1.2" />
          <path d="M2 5h126" stroke="#d1c5bf" strokeWidth="1" />
        </g>
      ))}
    </g>
  )
}

function EndKnots() {
  return [10, 120].map((x) => (
    <g key={x} transform={`translate(${x} 0)`}>
      <path d="M0 3v22" strokeWidth="3.5" />
      <path d="m-1 11 2-2m-2 9 2-2" stroke="#ffce67" strokeWidth="1.8" />
    </g>
  ))
}

function FrenchLinks() {
  return (
    <>
      <Signatures />
      <g transform={spine}>
        <EndKnots />
        {[27, 81].map((x) => (
          <g key={x} transform={`translate(${x} 0)`}>
            {[3, 10, 17, 24].map((y) => (
              <g key={y} fill="#18294b">
                <circle cx="0" cy={y} r="1.6" />
                <circle cx="22" cy={y} r="1.6" />
              </g>
            ))}
            {[3, 10, 17].map((y) => (
              <g key={y} transform={`translate(0 ${y})`}>
                <path d="M0 0 22 7M0 7 22 0" strokeWidth="3.9" />
                <path d="M0 0 22 7M0 7 22 0" stroke="#ffb935" strokeWidth="1.7" />
              </g>
            ))}
          </g>
        ))}
      </g>
    </>
  )
}

function WovenTapes() {
  return (
    <>
      <Signatures />
      <g transform={spine}>
        <EndKnots />
      </g>
      {[28, 84].map((x) => (
        <g key={x} transform={alongSpine(x)}>
          <path d="M32 62 58 51 76 60 50 71v34l-18-9Z" fill="#293e76" />
          <path d="m32 62 26-11 18 9-26 11Z" fill="#4868a1" />
          <path d="m61 53-26 11v33m38-38-26 11v33" stroke="#b6d7ff" strokeWidth="1.2" />
          {[0, 7, 14, 21].map((y) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path d="m28 67 26 13" strokeWidth="4" />
              <path d="m28 67 26 13" stroke="#fff4c4" strokeWidth="2" />
            </g>
          ))}
        </g>
      ))}
    </>
  )
}

function ClothSpine() {
  return (
    <>
      <path d="M32 60 47 53 180 120l-16 8v30L31 91V64Z" fill="#27535f" />
      <path d="M32 60 47 53 180 120l-16 8Z" fill="#477f83" />
      <path d="m164 128 16-8v3l-13 6v24l13-6v4l-16 7Z" fill="#689998" />
      <path d="m33 62 129 66m-129-39 129 66" stroke="#aadbd0" strokeWidth="1.2" />
      <path d="M50 52 182 119" stroke="#96e3c8" strokeWidth="1.5" />
      {Array.from({ length: 33 }, (_, i) => (
        <path
          key={i}
          transform={alongSpine(i * 4)}
          d="m35 61 11-5M33 66v20"
          stroke="#b5e6e1"
          opacity=".3"
          strokeWidth=".9"
        />
      ))}
    </>
  )
}

function Notepad() {
  return (
    <>
      <path d="m118 104 124-38 22 15-99 44Z" fill="#9db9e5" stroke="none" />
      <path d="m116 104 107-46q27 13 45-10-9 25-50 43l-62 28Z" fill="#bed8fb" />
      <path d="M31 60 138 13l85 43q26 13 45-8L161 95q-17 21-45 9L31 62Z" fill="#fdfefe" />
      {[0, 1, 2, 3, 4, 5, 6].map((line) => (
        <path
          key={line}
          transform={alongSpine(11 * line)}
          d="m59 67 88-39"
          stroke="#7aa8e2"
          strokeWidth="1.12"
        />
      ))}
      <path d="m54 51 92 47" stroke="#f99496" strokeWidth="1.5" />
      <path d="M29 61 138 13l5 2-111 49Z" fill="#f37d64" />
      <path d="m32 61 105-46" stroke="#ffc3a5" strokeWidth="1.2" />
    </>
  )
}

export const handmade: typeof hardware = {
  'french-link': { height: 32, Fastener: FrenchLinks },
  tapes: { height: 32, Fastener: WovenTapes },
  'double-fan': { height: 25, Fastener: ClothSpine },
  padding: { height: 18, Fastener: Notepad },
}
