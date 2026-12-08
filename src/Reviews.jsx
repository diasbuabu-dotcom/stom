import React, { useState } from 'react';
import { Star } from 'lucide-react';

import { reviews } from './reviewsData';

export default function Reviews() {
  const [expanded, setExpanded] = useState(false);
  const average = (reviews.reduce((sum, entry) => sum + entry[2], 0) / reviews.length).toLocaleString('ru-RU');
  return <section className="reviews-section" id="reviews" aria-labelledby="reviews-title">
    <div className="section-heading"><div>
      <h2 id="reviews-title">Отзывы пациентов</h2>
      <p>10 демонстрационных отзывов о приёме в клинике</p>
    </div><div className="review-average"><div><Star fill="currentColor"/> {average}</div><span>из 5 баллов</span></div></div>
    <div className="reviews-grid" id="review-list">
      {reviews.slice(0, expanded ? reviews.length : 3).map(([name, service, stars, text]) =>
        <article className="review-card" key={name}>
          <div className="review-stars" aria-label={stars + ' из 5 звёзд'}>{Array.from({length:stars}, (_, i) => <Star key={i} aria-hidden="true"/>)}</div>
          <p>«{text}»</p>
          <div className="review-author"><span aria-hidden="true">{name[0]}</span><div><b>{name}</b><small>{service}</small></div></div>
        </article>)}
    </div><button className="review-toggle" aria-expanded={expanded} aria-controls="review-list" onClick={() => {
      setExpanded(!expanded);
      if (expanded) document.getElementById('reviews-title').scrollIntoView({block:'start'});
    }}>{expanded ? 'Свернуть отзывы' : 'Показать все 10 отзывов'}</button>
  </section>;
}
