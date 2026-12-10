import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

// Counts up to `value`; the digits are computed per frame.
const CountUp = ({value, delay}: {readonly value: number; readonly delay: number}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const progress = interpolate(frame, [delay, delay + 1.2 * fps], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  return <>{Math.round(value * progress)}</>;
};

const StatsInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 80}}>
        <Interactive.Div
          name="Stats heading"
          style={{
            fontFamily: 'Noto Sans Ethiopic',
            fontWeight: 800,
            fontSize: 84,
            color: '#ffffff',
            opacity: interpolate(frame, [0, 0.5 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          በመጽሐፉ ውስጥ ያለው
        </Interactive.Div>
        <div style={{display: 'flex', gap: 40}}>
          {[
            {value: 54, label: 'ገጾች'},
            {value: 12, label: 'ምዕራፎች'},
            {value: 40, label: 'ዝግጁ ፕሮምፕቶች'},
            {value: 30, label: 'የቀን እቅድ'},
          ].map((stat, i) => (
            <div
              key={stat.label}
              style={{
                width: 360,
                padding: '44px 20px',
                borderRadius: 28,
                background: 'rgba(9,38,43,0.65)',
                border: '2px solid rgba(217,164,65,0.35)',
                textAlign: 'center',
                opacity: interpolate(frame, [(0.3 + i * 0.15) * fps, (0.8 + i * 0.15) * fps], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                }),
              }}
            >
              <div style={{fontFamily: 'Montserrat', fontWeight: 800, fontSize: 150, lineHeight: 1, color: '#d9a441', fontVariantNumeric: 'tabular-nums'}}>
                <CountUp value={stat.value} delay={(0.3 + i * 0.15) * fps} />
              </div>
              <div style={{fontFamily: 'Noto Sans Ethiopic', fontWeight: 700, fontSize: 44, color: '#d6e4e4', marginTop: 18}}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export const Stats = Interactive.create({
  Component: StatsInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
