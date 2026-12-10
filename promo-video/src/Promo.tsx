import {linearTiming, TransitionSeries} from '@remotion/transitions';
import {fade} from '@remotion/transitions/fade';
import {slide} from '@remotion/transitions/slide';
import {useVideoConfig} from 'remotion';
import './fonts';
import {Benefit} from './scenes/Benefit';
import {Cta} from './scenes/Cta';
import {Hook} from './scenes/Hook';
import {Stats} from './scenes/Stats';
import {TitleScene} from './scenes/TitleScene';

export const Promo = () => {
  const {fps} = useVideoConfig();

  return (
    <TransitionSeries name="Scenes">
      <TransitionSeries.Sequence name="Hook" durationInFrames={4 * fps}>
        <Hook
          name="Hook"
          style={{
            background: 'radial-gradient(120% 90% at 50% 110%, #25454b 0%, #0e3b43 55%, #08262b 100%)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 15})} />
      <TransitionSeries.Sequence name="Title" durationInFrames={5 * fps}>
        <TitleScene
          name="Title"
          style={{background: 'radial-gradient(120% 90% at 85% 100%, #7a3d1c 0%, #25454b 45%, #0e3b43 75%)'}}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={linearTiming({durationInFrames: 15})} />
      <TransitionSeries.Sequence name="Benefit 1" durationInFrames={4 * fps}>
        <Benefit
          name="Benefit 1"
          image="img/ch2.jpg"
          number="01"
          title="የንድፍ ሐሳብ በደቂቃዎች"
          subtitle="ለአንድ ቦታና ቤተሰብ 5–10 የተለያዩ አማራጮችን በፍጥነት ያፍልቁ"
          style={{backgroundColor: '#0e3b43'}}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={linearTiming({durationInFrames: 15})} />
      <TransitionSeries.Sequence name="Benefit 2" durationInFrames={4 * fps}>
        <Benefit
          name="Benefit 2"
          image="img/ch1.jpg"
          number="02"
          title="ከስኬች ወደ ሬንደሪንግ"
          subtitle="ከእጅ ስኬች ወይም ከSketchUp ስክሪንሾት ማራኪ ምስል ይሥሩ"
          style={{backgroundColor: '#0e3b43'}}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={linearTiming({durationInFrames: 15})} />
      <TransitionSeries.Sequence name="Benefit 3" durationInFrames={4 * fps}>
        <Benefit
          name="Benefit 3"
          image="img/ch4.jpg"
          number="03"
          title="አሳማኝ ፕሮፖዛልና አቀራረብ"
          subtitle="ዝግጁ የፕሮፖዛል ናሙናና የደንበኛ ስብሰባ አካሄድ"
          style={{backgroundColor: '#0e3b43'}}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={linearTiming({durationInFrames: 15})} />
      <TransitionSeries.Sequence name="Benefit 4" durationInFrames={4 * fps}>
        <Benefit
          name="Benefit 4"
          image="img/ch5.jpg"
          number="04"
          title="ሪፖርትና ኢሜይል በግማሽ ጊዜ"
          subtitle="የሳይት ሪፖርት፣ ስፔሲፊኬሽንና የደንበኛ ኢሜይል በፍጥነት"
          style={{backgroundColor: '#0e3b43'}}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={slide({direction: 'from-right'})} timing={linearTiming({durationInFrames: 15})} />
      <TransitionSeries.Sequence name="Benefit 5" durationInFrames={4 * fps}>
        <Benefit
          name="Benefit 5"
          image="img/ch6.jpg"
          number="05"
          title="በAI ገቢ ማግኘት"
          subtitle="አዲስ አገልግሎቶች፣ የዋጋ ጥቅሎችና ደንበኞችን የት እንደሚያገኙ"
          style={{backgroundColor: '#0e3b43'}}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 15})} />
      <TransitionSeries.Sequence name="Stats" durationInFrames={4.5 * fps}>
        <Stats
          name="Stats"
          style={{
            background: 'radial-gradient(100% 120% at 0% 0%, #25454b, #0e3b43 60%)',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
      </TransitionSeries.Sequence>
      <TransitionSeries.Transition presentation={fade()} timing={linearTiming({durationInFrames: 15})} />
      <TransitionSeries.Sequence name="Call to action" durationInFrames={6 * fps}>
        <Cta
          name="Call to action"
          style={{background: 'radial-gradient(120% 90% at 85% 100%, #7a3d1c 0%, #25454b 45%, #0e3b43 75%)'}}
        />
      </TransitionSeries.Sequence>
    </TransitionSeries>
  );
};
