import { Link } from 'react-router-dom'

export const NotFoundPage = () => {
  return (
    <div className="h-screen flex items-center justify-center bg-background dark:bg-slate-950">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-textPrimary dark:text-slate-50 mb-4">
          404
        </h1>
        <p className="text-xl text-textSecondary dark:text-slate-400 mb-8">
          페이지를 찾을 수 없습니다.
        </p>
        <Link
          to="/"
          className="inline-block px-6 py-3 bg-primary-400 text-white rounded-lg hover:bg-primary-500 transition-colors duration-200"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
};
