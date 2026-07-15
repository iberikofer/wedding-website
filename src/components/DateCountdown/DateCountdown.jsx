import { weddingData } from '../../data/weddingData';
import { useCountdown } from '../../hooks/useCountdown';
import { useTimeSince } from '../../hooks/useTimeSince';
import AnimatedNumber from '../AnimatedNumber/AnimatedNumber';
import './DateCountdown.css';

export default function DateCountdown() {
  const { date } = weddingData;
  const countdown = useCountdown(date.targetDate);
  const timeSince = useTimeSince(date.targetDate);

  return (
    <section className="date__section">
      <h2
        className="main__title"
        data-aos="fade-up"
        data-aos-delay="200"
        data-aos-duration="600"
        data-aos-once="true"
      >
        {date.label}
      </h2>
      <h3
        className="main__subtitile"
        data-aos="fade-up"
        data-aos-delay="200"
        data-aos-duration="600"
        data-aos-once="true"
      >
        {date.dateString}
      </h3>
      <h2
        className="main__title"
        data-aos="fade-up"
        data-aos-delay="200"
        data-aos-duration="600"
        data-aos-once="true"
      >
        {date.countdownLabel}
      </h2>
      <div
        className="time__wrap"
        data-aos="fade-up"
        data-aos-delay="200"
        data-aos-duration="600"
        data-aos-once="true"
      >
        <div className="time__item">
          <AnimatedNumber value={countdown.days} />
          <AnimatedNumber value={countdown.labels.days} />
        </div>
        <div className="time__item">
          <AnimatedNumber value={countdown.hours} />
          <AnimatedNumber value={countdown.labels.hours} />
        </div>
        <div className="time__item">
          <AnimatedNumber value={countdown.minutes} />
          <AnimatedNumber value={countdown.labels.minutes} />
        </div>
        <div className="time__item">
          <AnimatedNumber value={countdown.seconds} />
          <AnimatedNumber value={countdown.labels.seconds} />
        </div>
      </div>

      <h2
        className="main__title time-since-title"
        data-aos="fade-up"
        data-aos-delay="200"
        data-aos-duration="600"
        data-aos-once="true"
      >
        {date.timeSinceLabel}
      </h2>
      <div
        className="time__wrap time-since-wrap"
        data-aos="fade-up"
        data-aos-delay="200"
        data-aos-duration="600"
        data-aos-once="true"
      >
        <div className="time__item">
          <AnimatedNumber value={timeSince.years} />
          <AnimatedNumber value={timeSince.labels.years} />
        </div>
        <div className="time__item">
          <AnimatedNumber value={timeSince.months} />
          <AnimatedNumber value={timeSince.labels.months} />
        </div>
        <div className="time__item">
          <AnimatedNumber value={timeSince.weeks} />
          <AnimatedNumber value={timeSince.labels.weeks} />
        </div>
        <div className="time__item">
          <AnimatedNumber value={timeSince.days} />
          <AnimatedNumber value={timeSince.labels.days} />
        </div>
        <div className="time__item">
          <AnimatedNumber value={timeSince.hours} />
          <AnimatedNumber value={timeSince.labels.hours} />
        </div>
        <div className="time__item">
          <AnimatedNumber value={timeSince.minutes} />
          <AnimatedNumber value={timeSince.labels.minutes} />
        </div>
        <div className="time__item">
          <AnimatedNumber value={timeSince.seconds} />
          <AnimatedNumber value={timeSince.labels.seconds} />
        </div>
      </div>
    </section>
  );
}
