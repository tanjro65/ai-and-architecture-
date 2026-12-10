import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

const HookInner = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40, padding: '0 160px', textAlign: 'center'}}>
        <Interactive.Div
          name="Hook line 1"
          style={{
            fontFamily: 'Noto Sans Ethiopic',
            fontWeight: 700,
            fontSize: 96,
            color: '#ffffff',
            lineHeight: 1.25,
            opacity: interpolate(frame, [0, 0.6 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            translate: interpolate(frame, [0, 0.8 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          AI አርክቴክቱን አይተካም፤
        </Interactive.Div>
        <Interactive.Div
          name="Hook line 2"
          style={{
            fontFamily: 'Noto Sans Ethiopic',
            fontWeight: 800,
            fontSize: 72,
            color: '#d9a441',
            lineHeight: 1.35,
            maxWidth: 1500,
            opacity: interpolate(frame, [1.3 * fps, 1.9 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            translate: interpolate(frame, [1.3 * fps, 2.1 * fps], ['0px 40px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          ግን AIን የሚጠቀም አርክቴክት የማይጠቀመውን ይቀድማል።
        </Interactive.Div>
      </div>
    </>
  );
};

export const Hook = Interactive.create({
  Component: HookInner,
  layout: 'absolute-fill',
  schema: {...Interactive.backgroundSchema},
});
