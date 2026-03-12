import { useNavigate } from 'react-router-dom';
import { ChevronRight, Clock, Tag, Share2 } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

// Helper to truncate long text
const truncate = (text, maxLength = 30) => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export default function TopBar({ breadcrumbs = [], title, tags = [], actions = true }) {
  const navigate = useNavigate();

  const handleBreadcrumbClick = (path) => {
    if (path) {
      navigate(path);
    }
  };

  return (
    <div className="h-16 border-b border-border bg-background-primary px-6 flex items-center justify-between sticky top-0 z-10">
      {/* Left side - Breadcrumbs & Title */}
      <div className="flex items-center gap-3">
        {breadcrumbs.length > 0 && (
          <div className="flex items-center gap-2 text-sm text-text-secondary">
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              const label = typeof crumb === 'string' ? crumb : crumb.label;
              const path = typeof crumb === 'string' ? null : crumb.path;

              return (
                <div key={index} className="flex items-center gap-2">
                  {index > 0 && <ChevronRight className="w-4 h-4" />}
                  {path && !isLast ? (
                    <button
                      onClick={() => handleBreadcrumbClick(path)}
                      className="hover:text-text-primary transition-colors cursor-pointer"
                    >
                      {truncate(label)}
                    </button>
                  ) : (
                    <span className={isLast ? 'text-text-primary font-medium' : ''}>
                      {truncate(label)}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
        {title && (
          <>
            {breadcrumbs.length > 0 && <ChevronRight className="w-4 h-4 text-text-muted" />}
            <h1 className="text-lg font-semibold text-text-primary">{title}</h1>
          </>
        )}
        {tags.length > 0 && (
          <div className="flex items-center gap-2 ml-4">
            {tags.map((tag, index) => (
              <Badge key={index} variant="outline">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>

      {/* Right side - Actions & Time Selector */}
      {actions && (
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" className="gap-2">
            <Tag className="w-4 h-4" />
            Tags
          </Button>
          <Button variant="ghost" size="sm" className="gap-2">
            <Share2 className="w-4 h-4" />
            Share
          </Button>
          <div className="h-6 w-px bg-border mx-2" />
          <Button variant="outline" size="sm" className="gap-2 bg-accent-blue/10 border-accent-blue/20 text-accent-blue hover:bg-accent-blue/20">
            <Clock className="w-4 h-4" />
            Since 30 minutes ago
          </Button>
        </div>
      )}
    </div>
  );
}
