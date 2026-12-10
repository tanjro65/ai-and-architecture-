import {CanvasImage, Easing, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const CtaInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <>
      <div style={{position: 'absolute', left: 220, top: 170, width: 500, height: 743, perspective: 1600}}>
        <CanvasImage
          name="Book cover"
          src={staticFile('img/cover.jpg')}
          width={500}
          height={743}
          fit="cover"
          style={{
            borderRadius: '4px 12px 12px 4px',
            boxShadow: '0 40px 80px rgba(0,0,0,0.55)',
            rotate: 'y 14deg',
            scale: interpolate(frame, [0, 1 * fps], [0.9, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({damping: 200}),
              output: 'perceptual-scale',
            }),
          }}
        />
      </div>
      <div style={{position: 'absolute', left: 860, right: 140, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 36}}>
        <Interactive.Div
          name="CTA headline"
          style={{
            fontFamily: 'Noto Sans Ethiopic',
            fontWeight: 800,
            fontSize: 92,
            lineHeight: 1.25,
            color: '#ffffff',
            opacity: interpolate(frame, [0.2 * fps, 0.8 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            translate: interpolate(frame, [0.2 * fps, 1 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          ዛሬ ይጀምሩ፤ ነገ ከሌሎች በፊት ይሁኑ
        </Interactive.Div>
        <Interactive.Div
          name="Price"
          style={{
            alignSelf: 'flex-start',
            fontFamily: 'Noto Sans Ethiopic',
            fontWeight: 800,
            fontSize: 72,
            color: '#0e3b43',
            backgroundColor: '#d9a441',
            borderRadius: 999,
            padding: '14px 56px',
            scale: interpolate(frame, [1 * fps, 1.6 * fps], [0.6, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({damping: 12}),
              output: 'perceptual-scale',
            }),
            opacity: interpolate(frame, [1 * fps, 1.3 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          399 ብር
        </Interactive.Div>
        <Interactive.Div
          name="Buy line"
          style={{
            fontFamily: 'Noto Sans Ethiopic',
            fontWeight: 700,
            fontSize: 48,
            color: '#d6e4e4',
            opacity: interpolate(frame, [1.8 * fps, 2.4 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          አሁኑኑ ይግዙና ያውርዱ
        </Interactive.Div>
        <Interactive.Div
          name="Telegram"
          style={{
            fontFamily: 'Montserrat',
            fontWeight: 600,
            fontSize: 46,
            color: '#e8833a',
            opacity: interpolate(frame, [2.2 * fps, 2.8 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          Telegram · @Visual_design_firm
        </Interactive.Div>
      </div>
    </>
  );
};

export const Cta = Interactive.create({
  Component: CtaInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
