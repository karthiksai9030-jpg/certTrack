import React, { useState } from 'react';
import { ViewState, Certification, User } from './types';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import CertificationList from './components/CertificationList';
import CertificationForm from './components/CertificationForm';
import Login from './components/Login';
import UserList from './components/UserList';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const [editingCert, setEditingCert] = useState<Certification | undefined>(undefined);

  const navigateTo = (view: ViewState) => {
    setCurrentView(view);
    if (view !== 'add') {
      setEditingCert(undefined); // Clear edit state on navigation
    }
  };

  const handleEdit = (cert: Certification) => {
    setEditingCert(cert);
    setCurrentView('add'); 
  };

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('dashboard');
  };

  // If not logged in, show Login screen
  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard userRole={user.role} userId={user.id} onNavigate={navigateTo} />;
      case 'list':
        return <CertificationList onEdit={handleEdit} userRole={user.role} userId={user.id} />;
      case 'users':
        return user.role === 'admin' ? <UserList /> : <Dashboard userRole={user.role} userId={user.id} onNavigate={navigateTo} />;
      case 'add':
        return (
          <CertificationForm 
            onBack={() => navigateTo('list')} 
            onSuccess={() => navigateTo('list')}
            initialData={editingCert}
          />
        );
      case 'verify':
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center max-w-lg mx-auto">
                <div className="bg-indigo-50 p-6 rounded-full mb-6">
                    <svg className="w-12 h-12 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Public Verification</h2>
                <p className="text-slate-500 mb-8">
                    To verify a certificate, enter the unique Token ID provided on the document.
                </p>
                <div className="flex w-full space-x-2">
                    <input 
                        type="text" 
                        placeholder="Enter Token ID (e.g. 883-FJD-992)" 
                        className="flex-1 px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    />
                    <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors">
                        Verify
                    </button>
                </div>
            </div>
        );
      case 'reports':
          return (
             <div className="p-12 text-center">
                <div className="inline-block p-4 bg-indigo-50 rounded-full mb-4">
                  <svg className="w-8 h-8 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-slate-900">Analytics Reports</h2>
                <p className="text-slate-500 mt-2">Detailed compliance reporting is coming soon.</p>
             </div>
          );
      default:
        return <Dashboard userRole={user.role} userId={user.id} onNavigate={navigateTo} />;
    }
  };

  return (
    <Layout 
      currentView={currentView} 
      onNavigate={navigateTo} 
      user={user}
      onLogout={handleLogout}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;