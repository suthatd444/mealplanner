import { useEffect, useState } from 'react';
import { supabase } from '@/utils/supabaseClient';
import { Navigate } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { setUser } from '@/redux/slice/auth-slice';
import { useDispatch } from 'react-redux';

const AuthWrapper = ({ children }) => {
  const dispatch=useDispatch();
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    supabase.auth.onAuthStateChange((_event, session) => {
      dispatch(setUser(session?.user ?? null));
    });
  }, []);
  useEffect(() => {
  
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setIsAuthenticated(!!session);
      setLoading(false);
    };

    checkAuth();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }



  return isAuthenticated ? (
    <div>
      <Header />
      <main className="p-4">
        {children}
      </main>
      <Footer />
    </div>
  ) : (
    <Navigate to="/login" replace />
  );
};

export default AuthWrapper;
