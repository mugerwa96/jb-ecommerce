import AuthLayoutTemplate from '@/layouts/auth/auth-card-layout';
import FrontLayout from './front-layout';

export default function AuthLayout({ children, title, description, ...props }: { children: React.ReactNode; title: string; description: string }) {
    return (
        <FrontLayout>
        <AuthLayoutTemplate title={title} description={description} {...props}>
            {children}
        </AuthLayoutTemplate>
                </FrontLayout>
    );
}
