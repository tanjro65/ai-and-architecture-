import {CanvasImage, Easing, Interactive, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  readonly image: string;
  readonly number: string;
  readonly title: string;
  readonly subtitle: string;
};

const BenefitInner = ({image, number, title, subtitle}: Props) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  return (
    <>
      <CanvasImage
        name="Chapter image"
        src={staticFile(image)}
        width={1920}
        height={1080}
        fit="cover"
        style={{
          position: 'absolute',
          inset: 0,
          scale: interpolate(frame, [0, durationInFrames], [1.04, 1.16], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            output: 'perceptual-scale',
          }),
        }}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(90deg, rgba(8,38,43,0.97) 0%, rgba(14,59,67,0.9) 38%, rgba(14,59,67,0.2) 70%, rgba(14,59,67,0) 100%)',
        }}
      />
      <div style={{position: 'absolute', left: 140, top: 0, bottom: 0, width: 860, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 24}}>
        <Interactive.Div
          name="Number"
          style={{
            fontFamily: 'Montserrat',
            fontWeight: 800,
            fontSize: 110,
            lineHeight: 1,
            color: '#d9a441',
            opacity: interpolate(frame, [0.1 * fps, 0.5 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          {number}
        </Interactive.Div>
        <Interactive.Div
          name="Benefit title"
          style={{
            fontFamily: 'Noto Sans Ethiopic',
            fontWeight: 800,
            fontSize: 96,
            lineHeight: 1.2,
            color: '#ffffff',
            opacity: interpolate(frame, [0.25 * fps, 0.75 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
            translate: interpolate(frame, [0.25 * fps, 1 * fps], ['-60px 0px', '0px 0px'], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {title}
        </Interactive.Div>
        <Interactive.Div
          name="Benefit subtitle"
          style={{
            fontFamily: 'Noto Sans Ethiopic',
            fontWeight: 500,
            fontSize: 46,
            lineHeight: 1.45,
            color: '#d6e4e4',
            opacity: interpolate(frame, [0.6 * fps, 1.2 * fps], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}),
          }}
        >
          {subtitle}
        </Interactive.Div>
      </div>
    </>
  );
};

export const Benefit = Interactive.create({
  Component: BenefitInner,
  layout: 'absolute-fill',
  schema: {
    ...Interactive.backgroundSchema,
    image: {type: 'asset', assetType: 'image', default: 'img/ch1.jpg', description: 'Image'},
    number: {type: 'string', default: '01', description: 'Number'},
    title: {type: 'string', default: '', description: 'Title'},
    subtitle: {type: 'string', default: '', description: 'Subtitle'},
  },
});
