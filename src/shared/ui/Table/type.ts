import type { User } from '@/store/users/types'
import type { userRequestsType } from '@/store/userRequests/types'

export interface TableProps {
  users?: User[] | null;
  usersRequests?: userRequestsType[] | null;
  openModal: (data: any) => void;
}