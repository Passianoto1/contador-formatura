import React, { useState, useEffect } from 'react';

const Countdown = ({ targetDate }) => {
  const calculateTimeLeft = () => {
    const difference = +new Date(targetDate) - +new Date();
    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { message: 'Parabéns, chegou o grande dia da nossa formatura!' };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="countdown-container">
      {timeLeft.message ? (
        <h2>{timeLeft.message}</h2>
      ) : (
        <div className="countdown">
          <p>{timeLeft.days} Dias</p>
          <p>{timeLeft.hours} Horas</p>
          <p>{timeLeft.minutes} Minutos</p>
          <p>{timeLeft.seconds} Segundos</p>
        </div>
      )}
    </div>
  );
};

export default Countdown;
