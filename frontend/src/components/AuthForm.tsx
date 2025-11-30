import { useState } from 'react';
import { Input } from './ui/input';
import { Label } from './ui/label';

interface AuthFormProps {
  onLogin: (email: string, password: string) => void;
  onRegister: (username: string, email: string, password: string) => void;
}

export function AuthForm({ onLogin, onRegister }: AuthFormProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isLogin) {
      onLogin(email, password);
    } else {
      onRegister(username, email, password);
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="mb-8 text-center">
        <h2 className="text-neutral-900 tracking-tight mb-2">
          {isLogin ? 'Вход' : 'Регистрация'}
        </h2>
        <p className="text-neutral-500 tracking-tight">
          {isLogin ? 'Войдите в свой аккаунт' : 'Создайте новый аккаунт'}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {!isLogin && (
          <div className="space-y-2">
            <Label htmlFor="username" className="text-neutral-700">
              Логин
            </Label>
            <Input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="border-neutral-300 focus:border-neutral-900"
            />
          </div>
        )}

        <div className="space-y-2">
          <Label htmlFor="email" className="text-neutral-700">
            Почта
          </Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border-neutral-300 focus:border-neutral-900"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-neutral-700">
            Пароль
          </Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border-neutral-300 focus:border-neutral-900"
          />
        </div>

        <div className="flex justify-center">
          <button
            type="submit"
            className="px-12 py-3 bg-neutral-900 text-white rounded transition-all duration-200 tracking-tight hover:bg-neutral-800"
          >
            {isLogin ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </div>
      </form>

      <div className="mt-6 text-center">
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="text-neutral-600 tracking-tight transition-colors hover:text-neutral-900"
        >
          {isLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Уже есть аккаунт? Войти'}
        </button>
      </div>
    </div>
  );
}
