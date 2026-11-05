import { queryOptions } from '@tanstack/react-query';
import { getWallet } from './deposits.functions';
export const walletQuery = queryOptions({ queryKey: ['wallet'], queryFn: () => getWallet(), refetchInterval: 10000 });