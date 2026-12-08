import type { Metadata } from 'next';
import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata({
  title: 'Sign In | NextCanna Connect',
  description: 'Access your NextCanna Connect account.',
  path: '/signin',
});

export default function SignInPage() {
  return (
    <div className="page" style={{ maxWidth: 560 }}>
      <p className="kick">Account</p>
      <h1>Sign in</h1>
      <p className="lede">Member accounts are being onboarded directly by our team during launch.</p>
      <p>
        If you have an active listing with NextCanna Connect, email{' '}
        <a href="mailto:hello@nextcannaconnect.com" style={{ color: 'var(--teal)', fontWeight: 600 }}>
          hello@nextcannaconnect.com
        </a>{' '}
        from the address tied to your listing and we&apos;ll get you access the same day. Online sign-in is coming
        soon.
      </p>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 24 }}>
        <Link href="/list-your-business" className="btn-tl">
          List your business
        </Link>
        <Link href="/contact" className="btn-ot">
          Contact us
        </Link>
      </div>
    </div>
  );
}
