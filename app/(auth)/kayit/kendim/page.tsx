import { RegisterForm } from '@/components/auth/RegisterForm';
import { tr } from '@/lib/tr';

export default function RegisterSelfPage() {
    return <RegisterForm title={tr.auth.createAccount} />;
}
