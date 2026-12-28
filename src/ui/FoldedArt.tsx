type FoldedProps = {
  id: string
  gradient: string
  shadow: string
  light: string
  dark: string
  edge: string
}

export function FoldedArt({ id, gradient, shadow, light, dark, edge }: FoldedProps) {
  if (id === 'accordion') {
    return (
      <g>
        <path
          d="M32 132 90 107l62 32 60-30 60 35-17 11-46-27-57 29-66-31-50 23Z"
          fill={edge}
          opacity=".24"
          filter={shadow}
        />
        {Array.from({ length: 4 }, (_, i) => (
          <g key={i} transform={'translate(' + (30 + i * 60) + ' ' + (i % 2 ? 18 : 49) + ')'}>
            <path d={i % 2 ? 'M0 0 60 31v95L0 95Z' : 'M0 0 60-31v95L0 95Z'} fill={i % 2 ? gradient : light} />
            <path d={i % 2 ? 'm2 3 56 29v91' : 'm2 91V1l56-29'} stroke="white" opacity=".65" />
            <path d={i % 2 ? 'M0 0v95' : 'M60-31v95'} stroke={edge} strokeWidth="1.2" />
          </g>
        ))}
        <path d="m30 144 60-31 60 31 60-31 60 31" strokeWidth="2" />
      </g>
    )
  }
  if (id === 'zine') {
    // The four leaves are doubled paper, with their joined edges on alternating sides.
    return (
      <g>
        <path d="m33 81 102-40 130 66-101 48Z" fill={edge} opacity=".27" filter={shadow} />
        <path d="m32 74 99-44 135 69-98 44q-6 3-11 0L32 80Z" fill={edge} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={'translate(' + -2 * i + ' ' + -6 * i + ')'}>
            <path d="M32 74 133 26l135 68v5l-98 43q-4 2-10-1L34 78Z" fill="#fffaf4" />
            <path d="M32 74 133 26l135 68-100 44q-3 1-8-1Z" fill={i === 2 ? light : '#fffdf9'} />
            <path d="m33 75 128 64q4 2 8 0l99-43" stroke={edge} opacity=".55" strokeWidth="1" />
          </g>
        ))}
        <path d="M30 59q-7 3 0 14l126 66q7 3 11-1l-6-16Z" fill={dark} />
        <path d="M31 59 126 15l136 64-96 44q-5 2-10 0L31 64q-5-3 0-5Z" fill={gradient} />
        <path d="m32 61 125 63q5 2 10 0l92-42" stroke="#fff" strokeWidth="1.1" opacity=".66" />
        <g transform="matrix(1 -.45 1 .5 147 69)" stroke={edge} strokeWidth="1.5">
          <path d="M-22-18H22V16H-22Z" fill="#fff8e9" />
          <circle cx="10" cy="-8" r="4" fill={light} />
          <path d="m-22 11 14-19 10 14 7-6 13 12v4h-44Z" fill={light} />
          <path d="M-22 23H9m-31 5h22" />
        </g>
      </g>
    )
  }
  return (
    <g>
      <path d="m34 84 99-49 134 69-104 48Z" fill={edge} opacity=".22" filter={shadow} />
      <path d="M30 70 133 27 268 94v5l-104 47L30 79Z" fill={edge} />
      <path d="m32 71 102-45 133 68-104 46Z" fill="#fff" />
      <path d="M34 69 132 22l133 65-99 49Z" fill="#f9fafc" />
      <path d="M32 65 135 17l133 63-103 48Z" fill={gradient} />
      <path d="m34 66 128 63 102-46" stroke="white" />
      <g transform="matrix(1 .49 0 1 32 65)">
        <path d="M0 0Q-7 7 0 15h18V0Z M114 0v15h17q-4-8 2-17Z" fill={dark} />
        <path d="M18 1Q14 7 18 14h96q-4-8 0-13Z" fill="#fffefb" />
        <path d="M17 8h94" stroke="#a6acbf" strokeWidth="1" />
        <path d="M19 1v13m94-13v13" stroke={edge} strokeWidth="2.4" />
      </g>
    </g>
  )
}
