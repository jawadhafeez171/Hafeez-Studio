export const trialDescription =
  "In the free trial at your home, I discuss your child's difficulties, work through a topic with them and suggest what to focus on next. You can see how I teach before deciding on regular classes.";

export const practicalFaqs = [
  {
    q: 'Who will teach my child?',
    a: 'I personally teach every class. I am an engineer by qualification, with over six years of teaching experience and a passion for helping students understand Maths and Physics.',
  },
  {
    q: 'How often are classes held?',
    a: 'Classes are held three days a week, for 1–2 hours per teaching day. The usual plan is 12 hours over four weeks: three one-hour classes each week. Two-hour sessions add to that total and can be agreed based on your child’s needs.',
  },
  {
    q: 'When do I pay?',
    a: 'Daily payment after each class is preferred, at ₹600 per hour. The first trial class is free.',
  },
];

export function TutorIntroduction() {
  return (
    <section className="t-section" aria-labelledby="teacher">
      <h2 id="teacher" className="t-h2">I personally teach every class.</h2>
      <p className="t-body">
        I am an engineer by qualification, with over six years of teaching experience.
        Teaching is a passion for me. I enjoy helping students understand why a method works,
        ask questions freely and build confidence in Maths and Physics.
      </p>
      <p className="t-body">
        Your child learns directly with me, at their own pace, with one-to-one attention in every lesson.
      </p>
    </section>
  );
}

export function LessonDetails() {
  return (
    <section className="t-section" aria-labelledby="schedule">
      <h2 id="schedule" className="t-h2">Class timings and payment</h2>
      <dl className="t-areas">
        <div>
          <dt>Three days a week</dt>
          <dd>1–2 hours per teaching day, with timings agreed together.</dd>
        </div>
        <div>
          <dt>A usual monthly plan of 12 hours</dt>
          <dd>
            Three one-hour classes a week over four weeks. If we arrange two-hour sessions,
            the total hours and fees increase accordingly.
          </dd>
        </div>
        <div>
          <dt>₹600 an hour · Daily payment preferred</dt>
          <dd>Payment after each class is preferred. The first trial class is free.</dd>
        </div>
      </dl>
    </section>
  );
}
