import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      retryDelay: attemptIndex => 1000 * 2 ** attemptIndex,
    },
  },
});

interface PropType {
  children: React.ReactNode;
}

export default function AppQueryClientProvider({ children }: PropType) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
