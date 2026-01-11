export interface FormMainProps {
  error?: { field: string; message: string };
  setUsername?: (value: string) => void;
  setPassword?: (value: string) => void;
  username?: string;
  password?: string;
  handleAddUser?: (e: React.FormEvent<HTMLFormElement>) => void;
  labelUserName: string;
  labelPassword: string;
  isPassword?: boolean;
}