import type { ReactNode } from 'react';
import { FigureBadge } from '../Card/Card';
import { MoonIcon } from '../Icon';
import './TimelineItem.css';

export type TimelineStep = {
  title: string;
  description: string;
  /** 표시용 시각 (예: "밤 10시") */
  timeLabel: string;
  /** datetime 속성 값 (예: "22:00") */
  time: string;
  status: 'live' | 'upcoming';
};

/** Figma Card / 오늘 밤의 흐름 안의 단계 목록 (진행 중 · 예정) */
export function Timeline({ steps }: { steps: TimelineStep[] }) {
  return (
    <ol className="timeline">
      {steps.map((step) => (
        <TimelineItem key={step.title} step={step} />
      ))}
    </ol>
  );
}

function TimelineItem({ step }: { step: TimelineStep }) {
  const live = step.status === 'live';
  const icon: ReactNode = live ? (
    <FigureBadge />
  ) : (
    <span className="timeline__icon-upcoming" aria-hidden="true">
      <MoonIcon />
    </span>
  );
  return (
    <li className="timeline__item" data-status={step.status}>
      {icon}
      <div className="timeline__text">
        <p className="timeline__title">
          {step.title}
          {live && <span className="timeline__live-dot" aria-hidden="true" />}
        </p>
        <p className="timeline__description">{step.description}</p>
      </div>
      <time className="timeline__time" dateTime={step.time}>
        {step.timeLabel}
      </time>
    </li>
  );
}
