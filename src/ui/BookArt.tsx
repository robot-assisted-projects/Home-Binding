import { useId } from 'react'
import { FoldedArt } from './FoldedArt'
import { handmade } from './HandmadeArt'
import { alongSpine, hardware } from './Hardware'

type Palette = [light: string, dark: string, edge: string, tint: string]
const colors: Record<string, Palette> = {
  pamphlet: ['#9dbaff', '#547fee', '#2854c6', '#eaf0ff'],
  japanese: ['#ffba91', '#f38156', '#be4a21', '#fff0e6'],
  coptic: ['#92dfcc', '#45b9a4', '#238477', '#e1f6ef'],
  'long-stitch': ['#ccaff7', '#a981e6', '#7152aa', '#f2ecff'],
  'french-link': ['#f3aacc', '#cd5794', '#9d376e', '#ffebf5'],
  tapes: ['#ffd589', '#eda14d', '#af611e', '#fff2df'],
  perfect: ['#ffe6a6', '#f1b643', '#cd8e1f', '#fff5db'],
  'double-fan': ['#a1dfc5', '#5fba9d', '#34816e', '#e8f8ef'],
  padding: ['#f6fbff', '#d9eaff', '#5281cc', '#e9efff'],
  accordion: ['#c8b4ff', '#8b72df', '#5a47a1', '#eeeaff'],
  zine: ['#ffcd81', '#f39944', '#b85b1d', '#fff0df'],
  slot: ['#8fe1d8', '#37b5ac', '#217d80', '#e3f8f5'],
  saddle: ['#8bdaee', '#50b3d2', '#257494', '#e3f6fb'],
  case: ['#ffaabc', '#e56587', '#b43864', '#fce9f0'],
  spiral: ['#acb9fa', '#6e80df', '#4652b8', '#ecefff'],
  'screw-post': ['#bfdd8b', '#80ae57', '#527a38', '#eff7df'],
  'wire-o': ['#ffaeb2', '#e6556d', '#aa3947', '#ffecee'],
  comb: ['#8adedc', '#33b5c0', '#147b8a', '#e1f7f7'],
  discbound: ['#b1b7fb', '#7566d6', '#4d419c', '#eeedff'],
  snap: ['#a0d2ff', '#3f90df', '#1b63a1', '#e7f3ff'],
  ring: ['#ffdd86', '#ec933b', '#be5d17', '#fff2db'],
  thermal: ['#a6e9e6', '#46b7ba', '#18797f', '#e4f6f6'],
  strip: ['#efade2', '#cf66b1', '#9f3785', '#fcecf8'],
  channel: ['#95b5dc', '#4269a3', '#2c4c83', '#e9f0fa'],
  slide: ['#c5e7af', '#70bd82', '#418351', '#ebf8e9'],
}

export const tint = (id: string) => colors[id]?.[3] ?? '#f1f5ff'

const ink = '#18294b'
const holes = [0, 36, 72, 108]

// The shared projection keeps scale consistent, while each edge shows its fastener.
export function BookArt({ id }: { id: string }) {
  const key = useId()
  const [light, dark, edge] = colors[id] ?? colors.pamphlet
  const binding = hardware[id] ?? handmade[id]
  const slim = id === 'pamphlet' || id === 'saddle'
  const height = binding?.height ?? (slim ? 9 : id === 'japanese' ? 16 : 32)
  const board = 'M32 59 134 15q4-2 8 0l125 64q6 3 0 6l-99 44q-5 2-9 0L32 65q-6-3 0-6Z'
  const threadColor = id === 'coptic' ? '#ffba51' : '#fffef9'
  return (
    <svg
      viewBox="0 0 300 180"
      width="100%"
      height="100%"
      fill="none"
      stroke={ink}
      strokeWidth="1.55"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={key + 'top'} x1=".18" x2=".82" y1="1" y2=".05">
          <stop stopColor={dark} />
          <stop offset="1" stopColor={light} />
        </linearGradient>
        <filter id={key + 'shadow'} x="-25%" y="-40%" width="170%" height="190%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      {['accordion', 'zine', 'slot'].includes(id) ? (
        <FoldedArt
          id={id}
          gradient={'url(#' + key + 'top)'}
          shadow={'url(#' + key + 'shadow)'}
          light={light}
          dark={dark}
          edge={edge}
        />
      ) : (
        <g transform={'translate(0 ' + (32 - height) * 0.5 + ')'}>
          <path
            d={board}
            transform={'translate(-2 ' + (height + 9) + ')'}
            fill={edge}
            opacity=".23"
            filter={'url(#' + key + 'shadow)'}
          />
          <path d={board} transform={'translate(0 ' + (height + 3) + ')'} fill={edge} />
          <path d={board} transform={'translate(0 ' + height + ')'} fill={light} />
          <g transform="translate(0 1)">
            <path d={'M34 62v' + height + 'l129 65 102-45v-' + height + 'L163 127Z'} fill="#fff" />
            {Array.from({ length: Math.floor(height / 2.7) }, (_, i) => (
              <path
                key={i}
                d="m163 127 100-44"
                stroke="#a1abc3"
                strokeWidth=".83"
                transform={'translate(0 ' + (i + 1) * 2.4 + ')'}
              />
            ))}
            <path d={'M34 62v' + height + 'l129 65v-' + height + 'Z'} fill="#e5eafa" />
            {id === 'coptic' &&
              [0, 6, 12, 18, 24].map((y) => (
                <path
                  key={y}
                  d="M35 63q-6 2 0 7l128 65q-5-5 0-7Z"
                  transform={'translate(0 ' + y + ')'}
                  fill="#fafbff"
                  strokeWidth="1.2"
                />
              ))}
            {id !== 'coptic' &&
              Array.from({ length: Math.floor(height / 3) }, (_, i) => (
                <path
                  key={i}
                  d="m35 63 127 64"
                  stroke="#7583a4"
                  strokeWidth=".8"
                  transform={'translate(0 ' + (i + 1) * 2.7 + ')'}
                />
              ))}
          </g>
          {['perfect', 'case', 'long-stitch'].includes(id) && (
            <path d="M36 59Q25 60 28 79l1 16q0 4 6 7l126 63q4 2 8-1l-2-38Z" fill={edge} />
          )}
          {slim && <path d="M33 61Q20 66 35 76l123 62q-4-7 3-11Z" fill={edge} />}
          <path d={board} transform="translate(0 3)" fill={edge} />
          <path d={board} fill={'url(#' + key + 'top)'} />
          <path d="m32 62 128 65q4 2 8 0l99-44" stroke="#fff" opacity=".62" strokeWidth="1.25" />
          {binding && <binding.Fastener />}
          {!slim && !binding && id !== 'coptic' && id !== 'spiral' && (
            <>
              <path d="m52 51 134 68" stroke={edge} strokeWidth="1.1" />
              <path d="m54 50 134 68" stroke="white" strokeWidth="1" opacity=".65" />
            </>
          )}
          {id === 'pamphlet' && (
            <g strokeWidth="2.5" stroke="#13265c">
              <path d="m43 74 108 55" />
              {[0, 54, 108].map((x) => (
                <circle key={x} transform={alongSpine(x)} cx="43" cy="74" r="1.3" />
              ))}
              <path d="M97 102q-7 16-31 19m31-20q-11 22-4 32" />
            </g>
          )}
          {id === 'saddle' &&
            [0, 70].map((x) => (
              <g key={x} transform={alongSpine(x)}>
                <path d="M52 81q-1-4 3-2l14 7q3 1 2 5" strokeWidth="4" />
                <path d="M52 81q-1-4 3-2l14 7q3 1 2 5" strokeWidth="2" stroke="#fff" />
              </g>
            ))}
          {id === 'japanese' && (
            <g>
              <Stitch d="m42 58 11 6 108 55 13-6" color={threadColor} />
              {holes.map((x) => (
                <g key={x} transform={alongSpine(x)}>
                  <circle cx="53" cy="64" r="3" fill={ink} />
                  <Stitch d="M53 64q-13 3-13 7v12q1 6 5 6" color={threadColor} />
                </g>
              ))}
            </g>
          )}
          {id === 'coptic' &&
            holes.map((x) => (
              <g key={x} transform={alongSpine(x)}>
                <circle cx="52" cy="64" r="2.5" fill={ink} />
                <Stitch d="M52 64q-13 3-13 8v26q-2 5 4 7" color={threadColor} />
                {[0, 6, 12, 18].map((y) => (
                  <path key={y} d="m37 81 5-4" strokeWidth="1.7" transform={'translate(0 ' + y + ')'} />
                ))}
              </g>
            ))}
          {id === 'long-stitch' &&
            [0, 7, 14, 21].map((y) => (
              <g key={y} transform={'translate(0 ' + y + ')'}>
                <Stitch d="m40 77 11 5.5m13 7 65 33m12 6 11 5.5" color="#fff1cb" />
              </g>
            ))}
          {id === 'case' && (
            <>
              <path d="M228 113l19 10-9 1-1 6-20-12" fill="#ffb942" />
              {[0, 6, 84, 90].map((x) => (
                <path
                  key={x}
                  d="M48 80q-4 10 0 27"
                  transform={alongSpine(x)}
                  strokeWidth="2"
                  stroke="#ffcc67"
                />
              ))}
            </>
          )}
          {id === 'spiral' &&
            Array.from({ length: 20 }, (_, i) => (
              <g key={i} transform={alongSpine(i * 6.3)}>
                <circle cx="46" cy="61" r="2.7" fill={ink} />
                <path d="M46 61C42 44 19 55 22 75q1 16 10 20" strokeWidth="3" />
                <path d="M45 59C40 45 20 55 22 73" stroke="#9aa8d4" strokeWidth=".95" />
              </g>
            ))}
          {id === 'screw-post' &&
            [0, 100].map((x) => (
              <g key={x} transform={alongSpine(x)}>
                <ellipse cx="55" cy="65" rx="7" ry="4.3" fill="#b97625" />
                <ellipse cx="55" cy="63" rx="7" ry="4.3" fill="#ffcf6c" />
                <path d="m51 65 8-4" />
              </g>
            ))}
        </g>
      )}
    </svg>
  )
}

function Stitch({ d, color }: { d: string; color: string }) {
  return (
    <>
      <path d={d} strokeWidth="5" />
      <path d={d} stroke={color} strokeWidth="2.6" />
    </>
  )
}
