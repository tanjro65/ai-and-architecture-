import {Composition, Folder} from 'remotion';
import './fonts';
import {Promo} from './Promo';
import {Benefit} from './scenes/Benefit';

export const RemotionRoot = () => {
  return (
    <>
      <Composition
        id="BookPromo"
        component={Promo}
        durationInFrames={1065}
        fps={30}
        width={1920}
        height={1080}
      />
      <Folder name="Scenes">
        <Composition
          id="Benefit"
          component={Benefit}
          durationInFrames={120}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            image: 'img/ch2.jpg',
            number: '01',
            title: 'የንድፍ ሐሳብ በደቂቃዎች',
            subtitle: 'ለአንድ ቦታና ቤተሰብ 5–10 የተለያዩ አማራጮችን በፍጥነት ያፍልቁ',
            style: {backgroundColor: '#0e3b43'},
          }}
        />
      </Folder>
    </>
  );
};
