import { useId } from 'react'

// All layers share a projection. Offsets show the construction of a sewn book.
const stations = [0, 49, 98, 147]
const levels = [0, 25, 50]

export function Anatomy() {
  const prefix = useId()
  const ref = (part: string) => 'url(#' + prefix + part + ')'
  return (
    <svg
      className="anatomy"
      viewBox="0 0 600 330"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label="Exploded view of a sewn book. Folded groups of paper called signatures are stitched together with thread between two covers."
    >
      <defs>
        <linearGradient id={prefix + 'cover'} x1="0" x2="1" y1="0.9" y2="0">
          <stop stopColor="#355bea" />
          <stop offset=".55" stopColor="#527aff" />
          <stop offset="1" stopColor="#759dff" />
        </linearGradient>
        <linearGradient id={prefix + 'paper'} x2=".8" y2="1">
          <stop stopColor="#e4ebff" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
        <linearGradient id={prefix + 'metal'} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="#263859" />
          <stop offset=".45" stopColor="#ffffff" />
          <stop offset=".6" stopColor="#ffffff" />
          <stop offset="1" stopColor="#435577" />
        </linearGradient>
        <filter id={prefix + 'blur'} x="-30%" y="-60%" width="160%" height="230%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <g id={prefix + 'board'} stroke="#192e70" strokeWidth="1.55">
          <path d="M128 72v8q0 4 6 6l188 82q7 3 13 0l147-61q4-2 4-5v-7z" fill="#2742aa" />
          <path d="M329 169v-9l157-65v7q0 3-4 5l-147 61q-4 2-6 1Z" fill="#395edb" />
          <path
            d="M132 69 280 9q6-2 12 0l190 82q8 4 0 8l-147 61q-6 2-13 0L132 77q-8-4 0-8Z"
            fill={ref('cover')}
          />
          <path d="m131 73 193 85q5 2 9 0l149-62" stroke="#a7bbff" strokeWidth="1.3" />
          <path d="m147 64 198 87" stroke="#1f43b8" strokeWidth="1" />
          <path d="m150 63 198 87" stroke="#98b1ff" strokeWidth="1" />
        </g>
        <g id={prefix + 'section'} stroke="#233c73" strokeWidth="1.3">
          <path d="M137 77q-10 6 0 13l186 81q4 2 8 1l148-62v-11" fill="#f7faff" />
          <path d="m137 77 148-61 194 83-148 62q-4 2-8 0Z" fill={ref('paper')} />
          <path d="M328 162q-8 5 0 10l151-62V99Z" fill="#d7e3ff" />
          {[2.6, 5.2, 7.8].map((d) => (
            <path
              key={d}
              transform={'translate(0 ' + d + ')'}
              d="m329 162 149-62"
              stroke="#778bb6"
              strokeWidth=".8"
            />
          ))}
          <path d="M135 86l186 81" stroke="#b1c2e5" strokeWidth="1.6" />
          <path d="M136 81l186 82" stroke="white" strokeWidth="1.7" />
        </g>
      </defs>
      <path d="m129 236 151-64 207 89-152 62z" fill="#6485cb" opacity=".23" filter={ref('blur')} />
      <use href={'#' + prefix + 'board'} y="136" />
      <path
        d="M128 83v127m201-43v129m157-191v127M285 15v129"
        stroke="#536b9f"
        strokeDasharray="3 5"
        strokeWidth="1.1"
      />
      {/* Each section is stitched to the section immediately below. */}
      {levels.map((_, index) => {
        const offset = 98 - index * 25
        return (
          <g key={offset} transform={'translate(0 ' + offset + ')'}>
            <use href={'#' + prefix + 'section'} />
            {stations.map((x) => (
              <g key={x} transform={'translate(' + x + ' ' + x * 0.44 + ')'}>
                <ellipse cx="151" cy="89" rx="3" ry="2.8" fill="#18284d" />
                {index > 0 && <Thread d="M151 89c-10 6 6 18 0 25" />}
              </g>
            ))}
          </g>
        )
      })}
      <use href={'#' + prefix + 'board'} />
      {stations.map((x) => (
        <g key={x} transform={'translate(' + x + ' ' + x * 0.44 + ')'}>
          <ellipse cx="163" cy="77" rx="3.8" ry="2.3" fill="#142976" />
          <Thread d="M163 77c-13-5-28 2-20 17s-4 35 8 43" />
        </g>
      ))}
      <Thread d="M151 137c-18-9-46 35-73 30-18-3-20-25-3-26 18-1 20 38-3 60-22 20-51 2-43-11 5-9 22-4 27 6" />
      <g transform="translate(49 199) rotate(25)" stroke="#283756" strokeWidth="1.2">
        <path d="M0 0Q-3-5 9-4L135 0 9 4Q-3 5 0 0Z" fill={ref('metal')} />
        <ellipse cx="10" rx="7" ry="1.6" fill="#f2f6ff" />
      </g>
      <Thread d="M57 203q9 8 2 17" />
      <g stroke="#34466b" strokeWidth="1.2">
        <path d="M406 74 442 38h59M84 162 58 120H14M419 181l78 25h99M215 195l-53 86H77" />
        {[
          [406, 74],
          [84, 162],
          [419, 181],
          [215, 195],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="4.2" stroke="white" fill="#192f5f" />
        ))}
      </g>
      <g fill="#283b62" fontSize="17" fontWeight="550">
        <text x="507" y="43">
          Cover
        </text>
        <text x="14" y="112">
          Thread
        </text>
        <text x="501" y="197">
          Signatures
        </text>
        <text x="77" y="273">
          Spine
        </text>
      </g>
    </svg>
  )
}

function Thread({ d }: { d: string }) {
  return (
    <g>
      <path d={d} stroke="#a83b11" strokeWidth="3.9" />
      <path d={d} stroke="#ff7531" strokeWidth="2.8" />
      <path d={d} stroke="#ffcc93" strokeWidth=".95" strokeDasharray="1.1 3" />
    </g>
  )
}
