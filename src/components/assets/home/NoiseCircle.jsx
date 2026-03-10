// assets/NoiseCircle.jsx
export default function NoiseCircle({
  color = '#ffffff',
  className,
}) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <filter
          id="noiseSpread"
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
          filterUnits="userSpaceOnUse"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed="8"
            result="noise"
          >
            <animate
              attributeName="baseFrequency"
              dur="200s"
              values="0.8;1.1;0.8"
              repeatCount="indefinite"
            />
          </feTurbulence>

          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="80"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>

        <radialGradient id="fade">
          <stop offset="55%" stopColor="white" />
          <stop offset="75%" stopColor="white" stopOpacity="0.6" />
          <stop offset="100%" stopColor="black" />
        </radialGradient>

        <mask id="fadeMask">
          <rect width="100%" height="100%" fill="url(#fade)" />
        </mask>
      </defs>

      <circle
        cx="100"
        cy="100"
        r="75"
        fill={color}
        opacity="0.8"
        filter="url(#noiseSpread)"
        mask="url(#fadeMask)"
      />
    </svg>
  );
}
