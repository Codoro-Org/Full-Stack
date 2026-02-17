import { LoginForm } from '@/components/auth/LoginForm';
import { tr } from '@/lib/tr';

export default function LoginSelfPage() {
    return <LoginForm title={tr.auth.login} />;
}
