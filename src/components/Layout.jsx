import Sidebar from './Sidebar';
import TopBar from './TopBar';
import RightPanel from './RightPanel';

export default function Layout({ children, breadcrumbs = [], title, showRightPanel = false }) {
  return (
    <div className="flex h-screen bg-background-primary">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 ml-56 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <TopBar breadcrumbs={breadcrumbs} title={title} />

        {/* Page Content */}
        <div className="flex-1 flex overflow-hidden">
          {/* Main Content */}
          <main className="flex-1 overflow-y-auto">
            <div className="p-6">{children}</div>
          </main>

          {/* Right Panel (conditional) */}
          {showRightPanel && <RightPanel />}
        </div>
      </div>
    </div>
  );
}
