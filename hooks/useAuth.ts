import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authAPI } from '@/lib/api/auth';
import type { RegisterData, LoginData, User } from '@/lib/types';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { tr } from '@/lib/tr';

export function useAuth() {
    const router = useRouter();
    const { toast } = useToast();
    const queryClient = useQueryClient();

    const { data: user, isLoading: isLoadingUser, error: userError } = useQuery({
        queryKey: ['user'],
        queryFn: () => authAPI.getCurrentUser(),
        retry: false,
        staleTime: 1000 * 60 * 5, // 5 minutes
    });

    const loginMutation = useMutation({
        mutationFn: (data: LoginData) => authAPI.login(data),
        onSuccess: (data) => {
            queryClient.setQueryData(['user'], data.user);
            router.push('/dashboard');
            router.refresh();
        },
        onError: (error: Error) => {
            toast({
                variant: 'destructive',
                title: tr.auth.loginError,
                description: error.message,
            });
        },
    });

    const registerMutation = useMutation({
        mutationFn: (data: RegisterData) => authAPI.register(data),
        onSuccess: (data) => {
            queryClient.setQueryData(['user'], data.user);
            router.push('/dashboard');
            router.refresh();
        },
        onError: (error: Error) => {
            toast({
                variant: 'destructive',
                title: tr.auth.registerError,
                description: error.message,
            });
        },
    });

    const logoutMutation = useMutation({
        mutationFn: () => authAPI.logout(),
        onSuccess: () => {
            queryClient.setQueryData(['user'], null);
            router.push('/login');
            router.refresh();
        },
    });

    return {
        user,
        isLoadingUser,
        userError,
        login: loginMutation.mutate,
        register: registerMutation.mutate,
        logout: logoutMutation.mutate,
        isLoggingIn: loginMutation.isPending,
        isRegistering: registerMutation.isPending,
        isLoggingOut: logoutMutation.isPending,
    };
}
