'use client';

import { GoogleOAuthProvider } from '@react-oauth/google';
import { RegisterForm } from '../../components/auth/RegisterForm';

export default function Register() {
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || '756674380246-d6e09p1kfk6dca45kmm1gn8nphe137gv.apps.googleusercontent.com';

  return (
    <GoogleOAuthProvider clientId={clientId}>
      <RegisterForm />
    </GoogleOAuthProvider>
  );
}
