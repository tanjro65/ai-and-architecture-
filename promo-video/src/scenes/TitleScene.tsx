import {CanvasImage, Easing, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

const TitleSceneInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <>
      <div style={{position: 'absolute', left: 200, top: 130, width: 552, height: 820, perspective: 1600}}>
        <CanvasImage
          name="Book cover"
          src={staticFile('img/cover.jpg')}
          width={552}
          height={820}
          fit="cover"
          style={{
            borderRadius: '4px 12px 12px 4px',
            boxShadow: '0 40px 80px rgba(0,0,0,0.55)',
            rotate: interpolate(frame, [0, 5 * fps], ['y 28deg', 'y 8deg'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
            scale: interpolate(frame, [0, 1 * fps], [0.85, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.spring({damping: 200}),
              output: 'perceptual-scale',
            }),
          }}
        />
      </div>
      <div style={{position: 'absolute', left: 880, top: 0, bottom: 0, right: 120, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 28}}>
        <Interactive.Div
          name="Kicker"
          style={{
            fontFamily: 'Noto Sans Ethiopic',
            fontWeight: 700,
            fontSize: 40,
            color: '#e8833a',
            opacity: interpolate(frame, [0.3 * fps, 0.9 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          ለአርክቴክቶች የተጻፈ ተግባራዊ መመሪያ · በአማርኛ
        </Interactive.Div>
        <Interactive.Div
          name="Title AI"
          style={{
            fontFamily: 'Montserrat',
            fontWeight: 800,
            fontSize: 220,
            lineHeight: 0.9,
            color: '#d9a441',
            opacity: interpolate(frame, [0.5 * fps, 1.1 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            translate: interpolate(frame, [0.5 * fps, 1.3 * fps], ['0px 50px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          AI
        </Interactive.Div>
        <Interactive.Div
          name="Title Amharic"
          style={{
            fontFamily: 'Noto Sans Ethiopic',
            fontWeight: 800,
            fontSize: 120,
            lineHeight: 1.1,
            color: '#ffffff',
            opacity: interpolate(frame, [0.8 * fps, 1.4 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            translate: interpolate(frame, [0.8 * fps, 1.6 * fps], ['0px 50px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          እና አርክቴክቸር
        </Interactive.Div>
        <Interactive.Div
          name="Tagline"
          style={{
            fontFamily: 'Montserrat',
            fontWeight: 600,
            fontSize: 30,
            letterSpacing: '0.1em',
            whiteSpace: 'nowrap',
            color: '#f4e2bd',
            opacity: interpolate(frame, [1.6 * fps, 2.2 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          DESIGN FASTER · PRESENT BETTER · EARN MORE
        </Interactive.Div>
      </div>
    </>
  );
};

export const TitleScene = Interactive.create({
  Component: TitleSceneInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
