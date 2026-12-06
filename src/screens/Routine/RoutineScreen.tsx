import { WButton } from '../../components/WButton';
import { Card, CardAsideAction } from '../../components/Card/Card';
import { StatusPill } from '../../components/StatusPill/StatusPill';
import { StateTiles, type StateTileItem } from '../../components/StateTile/StateTile';
import { Timeline, type TimelineStep } from '../../components/TimelineItem/TimelineItem';
import { HeartIcon, MoonIcon, PlusIcon, WavesIcon } from '../../components/Icon';
import { notReady, useAnnounce } from '../../components/Announcer';
import { useScreenFocus } from '../useScreenFocus';
import './RoutineScreen.css';

const BODY_STATE: StateTileItem[] = [
  { icon: <WavesIcon />, label: '숨결', value: '깊어지는 중' },
  { icon: <HeartIcon />, label: '심장', value: '느려지는 중' },
  { icon: <MoonIcon />, label: '마음', value: '고요해요' },
];

const TONIGHT: TimelineStep[] = [
  { title: '숨결 명상', description: '진행 중 · 심박에 맞춰 파도 소리', timeLabel: '밤 10시', time: '22:00', status: 'live' },
  { title: '잠자리 들기', description: '예정 · 빗소리와 함께 잠들어요', timeLabel: '밤 11시', time: '23:00', status: 'upcoming' },
];

/** Figma WaveToMeditate_Page1_v2 (2056:1069). 핵심 행동: 진행 중인 숨결 명상 이어하기 */
export function RoutineScreen() {
  const headingRef = useScreenFocus<HTMLHeadingElement>();
  const announce = useAnnounce();

  return (
    <div className="screen screen--routine">
      <h1 ref={headingRef} className="greeting" tabIndex={-1}>
        <span className="greeting__line--regular">편안한 밤 되세요,</span>
        <span>잠들 준비를 해볼까요</span>
      </h1>
      <StatusPill>지금 내 호흡 · 잔잔한 물결</StatusPill>

      <div className="screen__spacer" />

      <div className="routine__dock">
        <StateTiles label="지금 몸의 상태" items={BODY_STATE} />
        <Card
          label="오늘 밤의 흐름"
          aside={
            <CardAsideAction>
              <WButton
                type="Ghost"
                size="Small"
                leadingIcon
                iconL={<PlusIcon />}
                label="추가"
                aria-label="오늘 밤의 흐름에 추가"
                onClick={() => announce(notReady('루틴 추가'))}
              />
            </CardAsideAction>
          }
          footer={
            <WButton
              type="Main"
              placement="CardBottom"
              label="숨결 명상 이어하기"
              onClick={() => announce(notReady('명상 재생'))}
            />
          }
        >
          <Timeline steps={TONIGHT} />
        </Card>
      </div>
    </div>
  );
}
