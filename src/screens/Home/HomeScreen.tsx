import { WButton } from '../../components/WButton';
import { Card, CardMeta, FeaturedSession } from '../../components/Card/Card';
import { StatusPill } from '../../components/StatusPill/StatusPill';
import { notReady, useAnnounce } from '../../components/Announcer';
import { useScreenFocus } from '../useScreenFocus';
import './HomeScreen.css';

/** Figma WaveToMeditate_Main_v2 (2056:944). 핵심 행동: 오늘의 명상 시작 */
export function HomeScreen() {
  const headingRef = useScreenFocus<HTMLHeadingElement>();
  const announce = useAnnounce();

  return (
    <div className="screen screen--home">
      <h1 ref={headingRef} className="greeting" tabIndex={-1}>
        <span className="greeting__line--regular">좋은 저녁이에요,</span>
        <span>오늘도 수고했어요.</span>
      </h1>
      <StatusPill>지금의 패턴 · 잔잔한 물결</StatusPill>

      <div className="screen__spacer" />

      <Card
        label="오늘의 명상"
        aside={<CardMeta>잠들기 전 루틴</CardMeta>}
        footer={
          <WButton
            type="Main"
            placement="CardBottom"
            label="명상 시작하기"
            onClick={() => announce(notReady('명상 재생'))}
          />
        }
      >
        <FeaturedSession title="심박에 맞춘 파도 패턴 명상" description="호흡을 따라 소리가 잔잔해져요" />
      </Card>
    </div>
  );
}
