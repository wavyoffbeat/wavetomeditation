import { useId, type ReactNode } from 'react';
import figureUrl from '../../assets/illustrations/card-figure.svg';
import './Card.css';

type CardProps = {
  /** 보라 점과 함께 표시하는 카드 라벨 (예: "오늘의 명상") */
  label: string;
  /** 라벨 줄 오른쪽 내용 (보조 문구 또는 Ghost 버튼) */
  aside?: ReactNode;
  children: ReactNode;
  /** 카드 아래에 붙는 행동. WButton placement="CardBottom" 을 넣는다 */
  footer?: ReactNode;
};

/**
 * 흰 카드 (Figma Card / 오늘의 명상, Card / 오늘 밤의 흐름).
 * DESIGN.md: 흰 카드는 위쪽 두 모서리만, CardBottom 버튼은 아래쪽 두 모서리만 둥글게 해서 한 덩어리로 보이게 한다.
 */
export function Card({ label, aside, children, footer }: CardProps) {
  const labelId = useId();
  return (
    <section className="card-stack" aria-labelledby={labelId}>
      <div className="card">
        <div className="card__header">
          <h2 id={labelId} className="card__label">
            <span className="card__label-dot" aria-hidden="true" />
            {label}
          </h2>
          {aside && <div className="card__aside">{aside}</div>}
        </div>
        {children}
      </div>
      {footer}
    </section>
  );
}

/** 라벨 줄 오른쪽의 보조 문구 */
export function CardMeta({ children }: { children: string }) {
  return <p className="card__meta">{children}</p>;
}

/** 라벨 줄 오른쪽에 놓는 작은 Ghost 버튼 자리. 버튼 여백만큼 바깥으로 빼서 글자 끝을 카드 오른쪽 여백에 맞춘다 */
export function CardAsideAction({ children }: { children: ReactNode }) {
  return <div className="card__aside-action">{children}</div>;
}

/** 홈 카드 본문: 그라데이션 원 + 제목 + 보조문구 */
export function FeaturedSession({ title, description }: { title: string; description: string }) {
  return (
    <div className="featured-session">
      <FigureBadge />
      <div className="featured-session__text">
        <p className="featured-session__title">{title}</p>
        <p className="featured-session__description">{description}</p>
      </div>
    </div>
  );
}

/** 카드 아이콘 원 (Surface/Brand/Gradient) + 인물 그래픽 */
export function FigureBadge() {
  return (
    <span className="figure-badge" aria-hidden="true">
      <img className="figure-badge__figure" src={figureUrl} alt="" width={30} height={35} />
    </span>
  );
}
