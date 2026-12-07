'use client';

export default function NewsletterForm() {
  return (
    <form className="news-form" onSubmit={(e) => e.preventDefault()}>
      <input type="email" placeholder="you@company.com" aria-label="Email address" />
      <button type="submit" className="btn-tl">
        Subscribe
      </button>
    </form>
  );
}
